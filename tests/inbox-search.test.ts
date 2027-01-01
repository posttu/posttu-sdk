import { expect, it, vi } from "vitest";
import { Posttu } from "../src/index";

it("sends inbox operators and paging in a read-only JSON request", async (): Promise<void> => {
	const data = { items: [], applied: { warnings: [], since: null, until: null }, nextOffset: null };
	const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(Response.json({ success: true, data }));
	const client = new Posttu({ apiKey: "test", fetch });
	const query = 'is:unread tag:"Priority customers" refund';
	const result = await client.inbox.search({ query, type: ["COMMENT"], offset: 10 });
	expect(result.data).toEqual(data);
	const [url, init] = fetch.mock.calls[0]!;
	expect(String(url)).toBe("https://posttu.com/api/v1/inbox/search");
	expect(init?.method).toBe("POST");
	expect(JSON.parse(String(init?.body))).toEqual({ query, type: ["COMMENT"], offset: 10 });
});
