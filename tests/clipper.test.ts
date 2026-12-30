import { describe, expect, expectTypeOf, it, vi } from "vitest";
import {
	Posttu, isPosttuRead, readPosttuSuccess, type ClipperEvent, type ClipperGetOperationResult,
	type ClipperWriteOptions, type PosttuPaths, type PosttuRequestInput,
} from "../src/index";
import { clipperPolicies } from "../src/generated/namespaces";
import { clipperPolicy } from "../src/retry";

const now = "2026-12-21T10:00:00.000Z";
const start = { estimateId: "3b327e5f-8111-4928-92ed-55bdf78b0724", approvalId: "8f4a24bd-8994-497c-b3d5-a334a177a2cc", maxCredits: 23.75 };
const job: ClipperGetOperationResult = {
	operationId: "op_show", projectId: "project_show", action: "start_clipper", status: "queued",
	inputRevision: null, revision: 0, jobVersion: 1, cutId: null, mediaId: null, targetOperationId: null,
	changes: [], correctionCount: 0, needsRecovery: false, createdAt: now, updatedAt: now,
	pollAfterSeconds: 5, reviewPath: "/dashboard/clipper?project=project_show",
	billing: { estimateId: start.estimateId, maxCredits: start.maxCredits, status: "reserved", chargedCredits: 0 },
};
const key = "show-interview-2026-12";
const ack = { success: true, data: job };

describe("Clipper", () => {
	it("preserves request and event distinctions in generated types", (): void => {
		type Estimate = PosttuPaths["POST /api/v1/clipper/estimates"]["body"];
		type Start = Extract<Estimate, { action: "start" }>;
		type Translation = Extract<Estimate, { action: "translate" }>;
		type Review = PosttuPaths["POST /api/v1/clipper/projects/{projectId}/translations/review"]["body"];
		type Input = PosttuRequestInput<PosttuPaths["POST /api/v1/clipper/projects"]>;
		expectTypeOf<Start>().toMatchTypeOf<{ mediaId: string }>();
		expectTypeOf<Translation>().toMatchTypeOf<{ projectId: string; revision: number; task: { kind: "translate" } }>();
		expectTypeOf<Extract<Review, { mode: "revise" }>>().toMatchTypeOf<{ confirm: "SAVE_DRAFT"; changes: { line: number; text: string }[] }>();
		expectTypeOf<Input>().toMatchTypeOf<{ body: typeof start; idempotencyKey: string }>();
		expectTypeOf<Parameters<Posttu["clipper"]["start"]>>().toEqualTypeOf<[typeof start, ClipperWriteOptions]>();
		expectTypeOf<Extract<ClipperEvent, { type: "clipper.render.ready" }>>().toMatchTypeOf<{ mediaId: string; status: "ready" }>();
		expectTypeOf<Extract<ClipperEvent, { type: "clipper.job.failed" }>>().toMatchTypeOf<{ mediaId: null; status: "failed" }>();
	});

	it("classifies all route templates and concrete paths including read-only POSTs", (): void => {
		const client = new Posttu({ apiKey: "test" });
		expect(Object.keys(client.clipper)).toHaveLength(47);
		expect(Object.keys(clipperPolicies)).toHaveLength(47);
		for (const [operation, policy] of Object.entries(clipperPolicies)) {
			const [method, template] = operation.split(" ") as [string, string];
			for (const path of [template, template.replace(/\{\w+\}/, "demo-42")]) {
				expect(clipperPolicy(method, path), operation).toEqual(policy);
				expect(isPosttuRead(method, path), operation).toBe(policy.effect === "read");
			}
		}
		expect(isPosttuRead("POST", "/api/v1/clipper/projects")).toBe(false);
		expect(isPosttuRead("POST", "/api/v1/clipper/projects/episode-1/drafts/preview")).toBe(true);
	});

	it("lists ready projects and recovers by the original key without making another purchase", async (): Promise<void> => {
		const fetch = vi.fn<typeof globalThis.fetch>()
			.mockResolvedValueOnce(Response.json({ success: true, data: { items: [], nextCursor: null } }))
			.mockResolvedValueOnce(Response.json(ack));
		const api = new Posttu({ apiKey: "test", fetch });
		expect((await api.clipper.listProjects({ status: "ready", limit: 5 })).data.items).toEqual([]);
		expect(fetch.mock.calls[0]?.[0]).toBe("https://posttu.com/api/v1/clipper/projects?status=ready&limit=5");
		const query = { requestKey: key, action: "start_clipper" as const };
		expect((await api.clipper.findOperation(query)).data.operationId).toBe("op_show");
		expect(fetch.mock.calls[1]?.[1]?.body).toBe(JSON.stringify(query));
	});

	it("sends an empty JSON object on unfiltered excerpt reads with both entry points", async (): Promise<void> => {
		const data = { projectId: "show", revision: 2, cutId: null, timeline: "source", words: [], warnings: [], question: null, nextCursor: null };
		const fetch = vi.fn<typeof globalThis.fetch>(async (): Promise<Response> => Response.json({ success: true, data }));
		const api = new Posttu({ apiKey: "test", fetch });
		await api.clipper.readExcerpt("show");
		await api.request("POST", "/api/v1/clipper/projects/{projectId}/excerpts", { params: { projectId: "show" } });
		expect(fetch).toHaveBeenCalledTimes(2);
		for (const [, init] of fetch.mock.calls) {
			expect(init?.body).toBe("{}");
			expect(new Headers(init?.headers).get("content-type")).toBe("application/json");
		}
	});

	it("keeps one key and body on an explicit replay and surfaces the server receipt", async (): Promise<void> => {
		const fetch = vi.fn<typeof globalThis.fetch>()
			.mockResolvedValueOnce(Response.json(ack, { status: 202 }))
			.mockResolvedValueOnce(Response.json(ack, { headers: { "Idempotency-Replayed": "true" } }));
		const onReceipt = vi.fn();
		const api = new Posttu({ apiKey: "test", fetch, onReceipt, defaultHeaders: { "idempotency-key": "unrelated" } });
		expect(await api.clipper.start(start, { idempotencyKey: key })).toEqual(ack);
		await api.request("POST", "/api/v1/clipper/projects", { body: start, idempotencyKey: key });
		for (const [url, init] of fetch.mock.calls) {
			expect(url).toBe("https://posttu.com/api/v1/clipper/projects");
			expect(new Headers(init?.headers).get("idempotency-key")).toBe(key);
			expect(init?.body).toBe(JSON.stringify(start));
		}
		expect(onReceipt).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ replayed: true }));
	});

	it("sends a JSON body on DELETE and keeps the path ID out of it", async (): Promise<void> => {
		const subscriptionId = "086e7662-bc1c-4f55-afdb-4f1f759d8f4b";
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(Response.json({
			success: true, data: { subscriptionId, origin: "https://studio.example.com", events: ["clipper.job.failed"], status: "removed", createdAt: now, updatedAt: now },
		}));
		const api = new Posttu({ apiKey: "test", fetch });
		await api.clipper.deleteWebhook(subscriptionId, { confirm: "DELETE" }, { idempotencyKey: key });
		expect(fetch).toHaveBeenCalledWith("https://posttu.com/api/v1/clipper/webhooks/" + subscriptionId, expect.objectContaining({
			method: "DELETE", body: '{"confirm":"DELETE"}', headers: expect.objectContaining({ "Idempotency-Key": key }),
		}));
	});

	it("rejects invalid keys and path IDs before sending, and never auto-retries a lost write", async (): Promise<void> => {
		const fetch = vi.fn<typeof globalThis.fetch>().mockRejectedValue(new Error("Lost reply"));
		const api = new Posttu({ apiKey: "test", fetch, maxRetries: 3 });
		await expect(api.clipper.start(start, { idempotencyKey: "short" })).rejects.toThrow("idempotencyKey");
		await expect(api.clipper.getProject("..")).rejects.toThrow("projectId");
		expect(fetch).not.toHaveBeenCalled();
		await expect(api.clipper.start(start, { idempotencyKey: key })).rejects.toThrow("Lost reply");
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it("refuses a malformed or mismatched paid job without replaying it", async (): Promise<void> => {
		const billing = job.billing!;
		const corrupt = [
			{ operationId: null }, { operationId: "" }, { operationId: "../unknown" }, { status: "not-a-status" },
			{ action: "create_clipper_drafts" }, { action: "suggest_clipper_cuts" }, { revision: 3 },
			{ reviewPath: "/dashboard/clipper?project=another" }, { pollAfterSeconds: null }, { billing: undefined },
			{ billing: { ...billing, estimateId: start.approvalId } }, { billing: { ...billing, maxCredits: 50 } },
			{ billing: { ...billing, status: "over" } }, { billing: { ...billing, chargedCredits: 0.001 } },
			{ billing: { ...billing, status: "settled", chargedCredits: 24 } },
			{ billing: { ...billing, chargedCredits: 1 } }, { projectId: null },
		];
		const fetch = vi.fn<typeof globalThis.fetch>();
		const api = new Posttu({ apiKey: "test", fetch, maxRetries: 3 });
		for (const fragment of corrupt) {
			fetch.mockResolvedValueOnce(Response.json({ success: true, data: { ...job, ...fragment } }, { status: 202 }));
			await expect(api.clipper.start(start, { idempotencyKey: key })).rejects.toMatchObject({
				outcome: "unconfirmed", code: "CLIPPER_INVALID_RESPONSE", canRetry: false, message: expect.stringContaining("identical key"),
			});
		}
		expect(fetch).toHaveBeenCalledTimes(corrupt.length);
	});

	it("accepts settled, undelivered and polled jobs only for the requested operation", async (): Promise<void> => {
		const settled = { ...job, status: "ready", revision: 1, pollAfterSeconds: null,
			billing: { ...job.billing, chargedCredits: 10.01, status: "settled" } };
		const data = { ...job, resumeWithSameKey: true, pollAfterSeconds: null };
		const fetch = vi.fn<typeof globalThis.fetch>()
			.mockResolvedValueOnce(Response.json({ success: true, data }))
			.mockResolvedValueOnce(Response.json({ success: true, data: settled }))
			.mockResolvedValueOnce(Response.json({ success: true, data: settled }))
			.mockResolvedValueOnce(Response.json(ack));
		const api = new Posttu({ apiKey: "test", fetch });
		expect((await api.clipper.start(start, { idempotencyKey: key })).data).toEqual(data);
		expect((await api.clipper.getOperation(job.operationId)).data).toEqual(settled);
		await expect(api.clipper.getOperation("another")).rejects.toMatchObject({ code: "CLIPPER_INVALID_RESPONSE" });
		await expect(api.clipper.findOperation({ action: "render_clipper_cut", requestKey: key })).rejects.toMatchObject({ code: "CLIPPER_INVALID_RESPONSE" });
	});

	it("validates webhook destinations and events on historical subscription replays", async (): Promise<void> => {
		const request = { url: "https://studio.example.com/hooks/clipper",
			events: ["clipper.project.ready", "clipper.job.failed"] as ("clipper.project.ready" | "clipper.job.failed")[], confirm: "SAVE_WEBHOOK" as const };
		const removed = { subscriptionId: "086e7662-bc1c-4f55-afdb-4f1f759d8f4b", origin: "https://studio.example.com",
			events: request.events.slice().reverse(), status: "removed", createdAt: now, updatedAt: now };
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(
			Response.json({ success: true, data: removed }, { headers: { "Idempotency-Replayed": "true" } }));
		const api = new Posttu({ apiKey: "test", fetch });
		expect((await api.clipper.subscribeWebhook(request, { idempotencyKey: key })).data).toEqual(removed);
		for (const change of [{ origin: "https://other.example.com" }, { events: [] },
			{ events: ["clipper.render.ready"] }, { events: ["clipper.project.ready", "clipper.project.ready"] }]) {
			fetch.mockResolvedValueOnce(Response.json({ success: true, data: { ...removed, status: "pending", ...change } }));
			await expect(api.clipper.subscribeWebhook(request, { idempotencyKey: key })).rejects.toMatchObject({
				outcome: "unconfirmed", code: "CLIPPER_INVALID_RESPONSE",
			});
		}
	});

	it("treats a partial acknowledgement as unconfirmed and keeps Clipper recovery guidance", async (): Promise<void> => {
		const path = "/api/v1/clipper/projects/episode/renders";
		for (const res of [new Response(null, { status: 204 }), new Response("<html>"), Response.json({ success: true, data: {} })]) {
			await expect(readPosttuSuccess(res, "POST", path)).rejects.toMatchObject({ outcome: "unconfirmed", code: "CLIPPER_INVALID_RESPONSE", canRetry: false });
		}
		const failure = { success: false, code: "CONFLICT", error: "Check this project.", retryable: false, recovery: "Read the current revision." };
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(Response.json(failure, { status: 409 }));
		const api = new Posttu({ apiKey: "test", fetch });
		await expect(api.clipper.renderCut("episode", { revision: 2, cutId: "intro" }, { idempotencyKey: key })).rejects.toMatchObject({
			status: 409, code: failure.code, canRetry: false, details: failure,
		});
	});
});
