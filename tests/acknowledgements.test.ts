import { expect, it, vi } from "vitest";
import { Posttu, readPosttuSuccess, type PosttuReceipt } from "../src/index";
import { platformWriteFields } from "../src/generated/namespaces";

const endpoint = "/api/v1/twitter/posts/delete";
const body = { channelId: "channel", tweetIds: "101" };
const payload = { success: true, data: [{ status: 200, data: "101", message: "ok" }] };
const headers = { "Idempotency-Status": "unconfirmed", "X-Request-Id": "req_current" };
const replay = {
	"Idempotency-Replayed": "true",
	"Idempotency-Original-Request-Id": "req_original",
	"X-Request-Id": "req_now",
};

it("requires an explicit acknowledgement on every documented platform write", async (): Promise<void> => {
	expect(Object.keys(platformWriteFields)).toHaveLength(201);
	for (const path of Object.keys(platformWriteFields)) {
		await expect(readPosttuSuccess(Response.json({}), "POST", path), path).rejects.toMatchObject({
			code: "PLATFORM_INVALID_RESPONSE",
			outcome: "unconfirmed",
			retryable: false,
			canRetry: false,
		});
	}
});

it.each([
	{},
	[],
	{ error: "upstream failure" },
	{ success: true },
	{ success: "true", data: {} },
	{ success: true, error: "upstream failure", data: {} },
	{ status: 500 },
	204,
	205,
])("rejects missing acknowledgements in both SDK request styles (%j)", async (value): Promise<void> => {
	const fetch = vi.fn<typeof globalThis.fetch>(async () =>
		typeof value === "number" ? new Response(null, { status: value }) : Response.json(value),
	);
	const client = new Posttu({ apiKey: "test", fetch });
	const expected = {
		code: "PLATFORM_INVALID_RESPONSE",
		outcome: "unconfirmed",
		retryable: false,
		canRetry: false,
	};
	await expect(client.twitter.postsDelete(body, { maxRetries: 2 })).rejects.toMatchObject(expected);
	await expect(client.request("POST", endpoint, { body })).rejects.toMatchObject(expected);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it("enforces operation-specific status, ID and envelope requirements", async (): Promise<void> => {
	for (const path of ["/api/v1/onlyfans/conversations/message/send", "/api/v1/redgifs/posts/delete"]) {
		for (const status of [undefined, "200", 0, 302, 400]) {
			await expect(
				readPosttuSuccess(Response.json({ success: true, status, data: { id: "1" } }), "POST", path),
			).rejects.toMatchObject({ outcome: "unconfirmed" });
		}
		await expect(
			readPosttuSuccess(Response.json({ success: true, status: 200, data: { id: "1" } }), "POST", path),
		).resolves.toMatchObject({ status: 200 });
	}
	await expect(
		readPosttuSuccess(
			Response.json({ success: true, status: 200, data: {} }),
			"POST",
			"/api/v1/onlyfans/conversations/message/send",
		),
	).rejects.toMatchObject({ outcome: "unconfirmed" });
	await expect(
		readPosttuSuccess(
			Response.json({ success: true, status: 201, data: {} }),
			"POST",
			"/api/v1/redgifs/posts/delete",
		),
	).rejects.toMatchObject({ outcome: "unconfirmed" });
	await expect(
		readPosttuSuccess(Response.json({ success: true }), "POST", "/api/v1/onlyfans/posts/update"),
	).rejects.toMatchObject({ outcome: "unconfirmed" });
	for (const path of ["/api/v1/tiktok/posts/delete", "/api/v1/onlyfans/posts/delete"]) {
		await expect(readPosttuSuccess(Response.json({ success: true }), "POST", path)).resolves.toEqual({
			success: true,
		});
	}
	await expect(
		readPosttuSuccess(new Response(null, { status: 204 }), "DELETE", "/api/v1/webhooks/ep"),
	).resolves.toBeUndefined();
	await expect(readPosttuSuccess(Response.json([]), "POST", "/api/v1/other/items")).resolves.toEqual([]);
	await expect(readPosttuSuccess(Response.json([]), "POST", "/api/v1/twitter/profile")).resolves.toEqual([]);
});

it("reports receipt storage and replay separately on client and request observers", async (): Promise<void> => {
	const receipts: PosttuReceipt[] = [];
	const onReceipt = vi.fn();
	const fetch = vi
		.fn<typeof globalThis.fetch>()
		.mockResolvedValueOnce(Response.json(payload, { headers }))
		.mockResolvedValueOnce(Response.json(payload, { headers: replay }));
	const client = new Posttu({ apiKey: "test", fetch, onReceipt });
	await expect(client.twitter.postsDelete(body)).resolves.toEqual(payload);
	expect(onReceipt).toHaveBeenCalledWith({
		method: "POST",
		endpoint,
		status: "unconfirmed",
		replayed: false,
		requestId: "req_current",
	});
	await expect(
		client.request("POST", endpoint, {
			body,
			onReceipt: (receipt): void => {
				receipts.push(receipt);
			},
		}),
	).resolves.toEqual(payload);
	expect(receipts).toEqual([
		{ method: "POST", endpoint, replayed: true, originalRequestId: "req_original", requestId: "req_now" },
	]);
	expect(onReceipt).toHaveBeenCalledTimes(1);
});

it("does not reject or replay confirmed writes when an observer throws or rejects", async (): Promise<void> => {
	for (const observer of [
		(): never => {
			throw new Error("observer");
		},
		async (): Promise<void> => {
			throw new Error("async observer");
		},
	]) {
		const fetch = vi.fn<typeof globalThis.fetch>(async () => Response.json(payload, { headers }));
		const client = new Posttu({ apiKey: "test", fetch, onReceipt: observer });
		await expect(client.twitter.postsDelete(body, { maxRetries: 2 })).resolves.toEqual(payload);
		expect(fetch).toHaveBeenCalledTimes(1);
	}
});

it("exposes replay headers on errors and never retries them", async (): Promise<void> => {
	const fetch = vi.fn<typeof globalThis.fetch>(async () =>
		Response.json(
			{ success: false, error: "Uncertain", code: "PARTIAL_WRITE", partial: true },
			{ status: 502, headers: replay },
		),
	);
	const client = new Posttu({ apiKey: "test", fetch });
	await expect(client.twitter.postsDelete(body, { maxRetries: 2 })).rejects.toMatchObject({
		canRetry: false,
		receipt: { replayed: true, originalRequestId: "req_original", requestId: "req_now" },
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it("keeps Fansly provider fields opaque only after verifying a receipt", async (): Promise<void> => {
	for (const op of ["conversations/message/send", "posts/comments/create", "posts/reply/create", "posts/edit"]) {
		const path = "/api/v1/fansly/" + op;
		const envelope = (data: unknown) => ({ success: true, data });
		const decode = (data: unknown) => readPosttuSuccess(Response.json(envelope(data)), "POST", path);
		for (const missing of [null, {}, { id: "0" }, { id: "000" }, { id: -1 }]) {
			await expect(decode(missing)).rejects.toMatchObject({ outcome: "unconfirmed", canRetry: false });
		}
		const alternate = op.startsWith("posts/") ? { postId: "42" } : { response: { id: "42" } };
		for (const data of [alternate, { id: "10000000000000000001" }, { id: "42", status: 500, success: false }]) {
			await expect(decode(data)).resolves.toEqual(envelope(data));
		}
	}
});

it("validates OnlyFans IDs exactly as the server does before confirming delivery or updates", async (): Promise<void> => {
	for (const op of ["conversations/message/send", "posts/update", "fans/update"]) {
		const decode = (id: unknown) => readPosttuSuccess(
			Response.json(op.endsWith("/send") ? { success: true, status: 200, data: { id } } : { success: true, id }),
			"POST", "/api/v1/onlyfans/" + op,
		);
		for (const id of [0, -1, "000", "bad id", "a".repeat(129), 2 ** 53, 0.5])
			await expect(decode(id)).rejects.toMatchObject({ outcome: "unconfirmed", canRetry: false });
		for (const id of [1, "10000000000000000001", "a_B-1"])
			await expect(decode(id)).resolves.toMatchObject({ success: true });
	}
});
