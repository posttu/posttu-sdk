import { afterEach, describe, expect, it, vi } from "vitest";
import { Posttu } from "../src/index";

function detail(phase: string, extra = {}): Response {
	return Response.json({ success: true, data: { posts: [
		{ id: "sibling", publishing: { phase: "published" } },
		{ id: "target", publishing: { phase, revision: 4, nextAction: "wait", ...extra } },
	] } });
}

it("passes an exact TikTok clip from regional search into a draft", async () => {
	const clipId = "7584037896080918529";
	const fetch = vi.fn<typeof globalThis.fetch>()
		.mockResolvedValueOnce(Response.json({ success: true, data: {
			items: [{ trackId: "51", clips: [{ clipId }] }],
		} }))
		.mockResolvedValueOnce(Response.json({ success: true, data: ["draft"] }));
	const client = new Posttu({ apiKey: "test", fetch });
	const query = { channelId: "ch_tiktok", q: "summer", offset: 100 };
	const result = await client.tiktok.musicSearch(query);
	const selected = result.data?.items[0]?.clips[0]?.clipId;
	if (!selected) throw new Error("No clip returned");
	const music = { mode: "track", clipId: selected, originalVolume: 0 } as const;
	await client.posts.create({
		isDraft: true,
		postDetails: { channels: [query.channelId], base: {
			postType: "singleVideo", text: "Example", media: ["med_video"], other: { TIKTOK: { music } },
		} },
	});
	expect(String(fetch.mock.calls[0]?.[0])).toContain("/api/v1/tiktok/music/search");
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(query);
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body)).postDetails.base.other.TIKTOK.music)
		.toEqual({mode:"track", clipId, originalVolume:0});
});

describe("posts.waitForPublish", () => {
	afterEach(() => { vi.useRealTimers(); });

	it("preserves dispatch outcomes and never replays create or edit after a lost reply", async () => {
		const outcomes = [{ id: "target", accepted:false }];
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(Response.json({data:["target"],outcomes}, {status:502})).mockRejectedValueOnce(new Error("lost"));
		const client = new Posttu({apiKey:"test",fetch});
		await expect(client.posts.create({ postDetails:{base:{text:"hello"},channels:["ch"]} })).rejects.toMatchObject({status:502,details:{outcomes}});
		await expect(client.posts.update("target",{text:"edited"})).rejects.toThrow("lost");
		expect(fetch).toHaveBeenCalledTimes(2);
	});

	it("matches by ID and honors checkAfter, then returns the confirmed target", async () => {
		vi.useFakeTimers();
		const fetch = vi.fn<typeof globalThis.fetch>()
			.mockResolvedValueOnce(detail("retry_scheduled", { checkAfter: new Date(Date.now() + 5_000).toISOString() }))
			.mockResolvedValueOnce(detail("published", { nextAction: "none", revision:5 }));
		const wait = new Posttu({ apiKey:"test", fetch }).posts.waitForPublish("target");
		await vi.advanceTimersByTimeAsync(4_999);
		expect(fetch).toHaveBeenCalledTimes(1);
		await vi.advanceTimersByTimeAsync(1);
		expect(await wait).toMatchObject({ outcome:"published", post:{ id:"target" } });
		expect(fetch.mock.calls.map(([, init]) => init?.method)).toEqual(["GET","GET"]);
	});

	it("bounds Retry-After by the caller's deadline and keeps the last state", async () => {
		vi.useFakeTimers();
		const fetch = vi.fn<typeof globalThis.fetch>()
			.mockResolvedValueOnce(detail("publishing"))
			.mockResolvedValueOnce(new Response("", { status:429, headers:{ "Retry-After":"60" } }));
		const wait = new Posttu({apiKey:"test", fetch}).posts.waitForPublish("target", {timeoutMs:5000});
		await vi.advanceTimersByTimeAsync(5000);
		expect(await wait).toMatchObject({ outcome:"timeout", post:{id:"target"}, statusUrl:"https://posttu.com/api/v1/posts/target" });
		expect(fetch).toHaveBeenCalledTimes(2);
	});

	it("stops polling when the server explicitly forbids retrying a transient error", async (): Promise<void> => {
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(Response.json({
			error: "Daily limit reached", code: "DAILY_LIMIT_EXCEEDED", retryable: false,
		}, { status: 429 }));
		const client = new Posttu({ apiKey: "test", fetch });
		await expect(client.posts.waitForPublish("target")).rejects.toMatchObject({
			code: "DAILY_LIMIT_EXCEEDED", retryable: false,
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it.each(["handed_off", "awaiting_approval", "failed", "draft"])("stops on %s", async (phase) => {
		const client = new Posttu({ apiKey:"test", fetch: async () => detail(phase, {nextAction:"review"}) });
		expect((await client.posts.waitForPublish("target")).outcome).toBe("stopped");
	});

	it("never claims success for a missing destination or a lost response", async () => {
		const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(detail("published"))
			.mockResolvedValueOnce(new Response("", {status:404})).mockRejectedValueOnce(new Error("Network unavailable"));
		const client = new Posttu({apiKey:"test",fetch});
		for (let i=0;i<3;i++) expect((await client.posts.waitForPublish("missing")).outcome).toBe("unconfirmed");
		expect(fetch).toHaveBeenCalledTimes(3);
	});

	it("bounds a hanging read and respects caller cancellation", async () => {
		vi.useFakeTimers();
		const fetch = vi.fn<typeof globalThis.fetch>().mockImplementation(() => new Promise<Response>(() => {}));
		const client = new Posttu({apiKey:"test",fetch});
		const wait = client.posts.waitForPublish("target", {timeoutMs:100});
		await vi.advanceTimersByTimeAsync(100);
		expect((await wait).outcome).toBe("timeout");
		const controller = new AbortController();
		controller.abort(new Error("cancelled"));
		await expect(client.posts.waitForPublish("target", {signal:controller.signal})).rejects.toThrow("cancelled");
		expect(fetch).toHaveBeenCalledTimes(1);
	});
});
