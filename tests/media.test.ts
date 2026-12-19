import { it, expect, vi } from "vitest";
import { Posttu } from "../src";
const input = { filename: "photo.png", sessionId: "session", extension: "png", contentType: "image/png" };
const file = new Blob(["bytes"]);
it("isolates the signed PUT and waits for LIVE", async () => {
	const fetch = vi
		.fn<typeof globalThis.fetch>()
		.mockResolvedValueOnce(Response.json({ url: "https://storage.test/put", mediaId: "m" }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(Response.json({ data: [{ id: "m", exists: true, status: "PROCESSING" }] }))
		.mockResolvedValueOnce(Response.json({ status: "LIVE" }));
	const client = new Posttu({ apiKey: "key", fetch });
	expect(await client.uploadMedia(file, { ...input, meta: { isNsfw: true } })).toEqual({ mediaId: "m", status: "LIVE" });
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({ meta: { isNsfw: true } });
	expect(fetch.mock.calls[1]).toEqual([
		"https://storage.test/put",
		expect.objectContaining({
			method: "PUT",
			body: file,
			headers: { "Content-Type": "image/png", "If-None-Match": "*" },
			credentials: "omit",
		}),
	]);
	expect(fetch.mock.calls[3]?.[0]).toMatch(/\/api\/media\/m\/status$/);
});
it("does not finalize after a failed PUT", async () => {
	const fetch = vi
		.fn<typeof globalThis.fetch>()
		.mockResolvedValueOnce(Response.json({ url: "https://storage.test/put", mediaId: "m" }))
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(new Posttu({ apiKey: "key", fetch }).uploadMedia(file, input)).rejects.toMatchObject({
		mediaId: "m",
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});
it("does not automatically replay a message after a lost response", async () => {
	const fetch = vi.fn<typeof globalThis.fetch>().mockRejectedValue(new Error("lost"));
	await expect(
		new Posttu({ apiKey: "key", fetch }).inbox.sendMessage({
			channelId: "ch",
			chatId: "recipient",
			platform: "TWITTER",
			messageData: { message: "hi" },
		}),
	).rejects.toThrow("lost");
	expect(fetch).toHaveBeenCalledTimes(1);
});
