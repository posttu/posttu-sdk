import { expect, it, vi } from "vitest";
import { Posttu } from "../src/index";

it("routes the complete workspace webhook lifecycle", async () => {
	const fetch = vi.fn(async (): Promise<Response> => Response.json({ success: true, data: {} }));
	const api = new Posttu({ apiKey: "test", fetch }).webhooks;
	await api.events();
	await api.messages({ event: "post.publish.success" });
	await api.list({ limit: 3 });
	await api.create({ url: "https://example.org/events", events: ["post.publish.success"] });
	await api.get("ep_1");
	await api.update("ep_1", { disabled: true });
	await api.delete("ep_1");
	expect(
		fetch.mock.calls.map((call: unknown[]): string => String(call[0]).split("/api/v1/")[1] ?? ""),
	).toEqual([
		"webhooks/events",
		"webhooks/messages?event=post.publish.success",
		"webhooks?limit=3",
		"webhooks",
		"webhooks/ep_1",
		"webhooks/ep_1",
		"webhooks/ep_1",
	]);
});

it("does not automatically retry subscription creation on an ambiguous failure", async () => {
	const fetch = vi.fn(async (): Promise<Response> => Response.json({error: "Failed"}, {status: 502}));
	const api = new Posttu({apiKey: "test", fetch}).webhooks;
	await expect(api.create({url: "https://example.org/events", events: ["post.publish.success"]})).rejects.toThrow();
	expect(fetch).toHaveBeenCalledTimes(1);
});
