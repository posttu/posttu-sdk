import { expect, expectTypeOf, it, vi } from "vitest";
import { isPosttuRead, Posttu, type OnlyfansGetSubscribersCountInput, type PosttuPaths } from "../src/index";

it("uses query parameters for account GETs and leaves the legacy POST body intact", async (): Promise<void> => {
	const fetchMock = vi.fn<typeof fetch>(async (): Promise<Response> => Response.json({ success: true, data: {} }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	const channelId = "ch+01";
	expectTypeOf<OnlyfansGetSubscribersCountInput>().toEqualTypeOf<Parameters<typeof client.onlyfans.subscribersCount>[0]>();
	expectTypeOf<Parameters<typeof client.bluesky.accountMeGet>[0]>().toEqualTypeOf<{ channelId: string }>();
	expectTypeOf<PosttuPaths["GET /api/v1/bluesky/account/me"]>().toMatchTypeOf<{ query: { channelId: string } }>();
	await client.bluesky.accountMeGet({ channelId });
	await client.bluesky.accountMe({ channelId });
	await client.request("GET", "/api/v1/bluesky/account/me", { query: { channelId } });
	await client.linkedin.accountMeGet({ channelId });
	await client.linkedin.accountMe({ id: channelId });
	const bluesky = "https://posttu.com/api/v1/bluesky/account/me";
	const linkedin = "https://posttu.com/api/v1/linkedin/account/me";
	expect(fetchMock.mock.calls.map(([url, init]) => [url, init?.method, init?.body])).toEqual([
		[bluesky + "?channelId=ch%2B01", "GET", undefined],
		[bluesky, "POST", JSON.stringify({ channelId })],
		[bluesky + "?channelId=ch%2B01", "GET", undefined],
		[linkedin + "?channelId=ch%2B01", "GET", undefined],
		[linkedin, "POST", JSON.stringify({ id: channelId })],
	]);
});

it("keeps list POSTs and adds collection GETs with typed provider pagination", async (): Promise<void> => {
	const fetchMock = vi.fn<typeof fetch>(async (): Promise<Response> => Response.json({ success: true, data: {} }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	const options = { channelId: "ch", cursor: "a+/b=", limit: 10 };
	await client.bluesky.posts(options);
	await client.bluesky.postsList(options);
	await client.fanvue.posts({ channelId: "ch", page: 2, size: 5 });
	await client.redgifs.posts({ channelId: "ch", order: "best", type: "g" });
	expect(fetchMock.mock.calls.map(([url, init]) => [url, init?.method, init?.body])).toEqual([
		["https://posttu.com/api/v1/bluesky/posts?channelId=ch&cursor=a%2B%2Fb%3D&limit=10", "GET", undefined],
		["https://posttu.com/api/v1/bluesky/posts/list", "POST", JSON.stringify(options)],
		["https://posttu.com/api/v1/fanvue/posts?channelId=ch&page=2&size=5", "GET", undefined],
		["https://posttu.com/api/v1/redgifs/posts?channelId=ch&order=best&type=g", "GET", undefined],
	]);
});

it("does not fall back to POST when a server lacks a GET alias", async (): Promise<void> => {
	const fetchMock = vi.fn<typeof fetch>(async (): Promise<Response> => new Response(null, { status: 405 }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	await expect(client.bluesky.accountMeGet({ channelId: "ch" })).rejects.toMatchObject({ status: 405, method: "GET" });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("preserves retries on approved POST reads without inferring safety from a shared GET", async (): Promise<void> => {
	expect(isPosttuRead("POST", "/api/v1/bluesky/posts/list")).toBe(true);
	expect(isPosttuRead("POST", "/api/v1/webhooks")).toBe(false);
	expect(isPosttuRead("POST", "/api/v1/new-platform/account/me")).toBe(false);
	const fetchMock = vi.fn<typeof fetch>()
		.mockRejectedValueOnce(new TypeError("Connection lost"))
		.mockResolvedValueOnce(Response.json({ success: true, data: {} }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	await client.bluesky.accountMe({ channelId: "ch" });
	expect(fetchMock.mock.calls.map(([, init]) => init?.method)).toEqual(["POST", "POST"]);
});

it.each(["", "<html>bad gateway</html>", '{"success":true,', "null"])("rejects a broken public platform response %j", async (body): Promise<void> => {
	const fetchMock = vi.fn<typeof fetch>(async () => new Response(body, { headers: { "x-request-id": "req_body" } }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	await expect(client.bluesky.accountMeGet({ channelId: "ch" })).rejects.toMatchObject({
		code: "PLATFORM_INVALID_RESPONSE", requestId: "req_body", canRetry: false,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("retains legacy logical failure receipts without replaying a write", async (): Promise<void> => {
	const fetchMock = vi.fn<typeof fetch>(async () => Response.json({
		success: false, code: "PARTIAL_WRITE", partial: true, data: ["101"], error: "Check status",
	}));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	await expect(client.twitter.postsDelete({ channelId: "ch", tweetIds: "101" })).rejects.toMatchObject({
		status: 200, code: "PARTIAL_WRITE", details: { data: ["101"] }, canRetry: false,
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("preserves an opaque OnlyFans post status once v1 confirms success", async (): Promise<void> => {
	const post = { id: 123, status: 409, success: true, data: { nested: true }, custom: "opaque" };
	const client = new Posttu({ apiKey: "test", fetch: async () => Response.json(post) });
	await expect(client.request("POST", "/api/v1/onlyfans/posts/get", { body: { channelId: "ch", postId: "123" } })).resolves.toEqual(post);
});

it("keeps existing collection and item POST names when both GET aliases exist", async (): Promise<void> => {
	const fetchMock = vi.fn<typeof fetch>(async (): Promise<Response> => Response.json({ success: true, data: {} }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	const channelId = "ch";
	const userUuid = "abc";
	await client.fanvue.subscribersQuery({ channelId, page: 2 });
	await client.fanvue.subscribers({ channelId, page: 2 });
	await client.fanvue.subscribersItem({ channelId, userUuid });
	await client.fanvue.subscribersGet({ channelId, userUuid });
	await client.bluesky.postsItem({ channelId, postId: "123" });
	await client.bluesky.postsGet({ channelId, postId: ["123"] });
	await client.facebook.postsOverviewGet({ channelId, postId: "123", includeComments: false });
	const base = "https://posttu.com/api/v1/";
	expect(fetchMock.mock.calls.map(([url, init]) => [url, init?.method, init?.body])).toEqual([
		[base + "fanvue/subscribers?channelId=ch&page=2", "GET", undefined],
		[base + "fanvue/subscribers", "POST", JSON.stringify({ channelId, page: 2 })],
		[base + "fanvue/subscribers/item?channelId=ch&userUuid=abc", "GET", undefined],
		[base + "fanvue/subscribers/get", "POST", JSON.stringify({ channelId, userUuid })],
		[base + "bluesky/posts/item?channelId=ch&postId=123", "GET", undefined],
		[base + "bluesky/posts/get", "POST", JSON.stringify({ channelId, postId: ["123"] })],
		[base + "facebook/posts/overview?channelId=ch&postId=123&includeComments=false", "GET", undefined],
	]);
});

it("preserves the confirmed OnlyFans update and rejects a transport failure with the same status", async () => {
 const post = { id:"123",success:true,status:409,code:"UNCONFIRMED",outcome:"unconfirmed",partial:true,warnings:["kept"] };
 const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json(post)).mockResolvedValueOnce(Response.json({...post,success:false},{status:409}));
 const client = new Posttu({apiKey:"test",fetch:fetchMock});
 const update=()=>client.onlyfans.postsUpdate({channelId:"ch",id:"123",data:{text:"example"}});
 await expect(update()).resolves.toEqual(post);
 await expect(update()).rejects.toMatchObject({status:409,code:"UNCONFIRMED",canRetry:false});
});

it("keeps Fanvue paging in the query and report criteria in JSON", async () => {
	const fetchMock = vi.fn<typeof fetch>(async () => Response.json({ success: true, data: {} }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	await client.fanvue.followersGet({ channelId: "ch", page: 2, size: 15 });
	await client.fanvue.earnings({ channelId: "ch", source: ["tip"], transactionOrderIds: ["ord1"] });
	expect(fetchMock).toHaveBeenCalledTimes(2);
	const [getUrl, get] = fetchMock.mock.calls[0]!;
	const [postUrl, post] = fetchMock.mock.calls[1]!;
	expect(get?.method).toBe("GET");
	expect(new URL(String(getUrl)).searchParams.get("page")).toBe("2");
	expect(post?.method).toBe("POST");
	expect(String(postUrl)).toBe("https://posttu.com/api/v1/fanvue/earnings");
	expect(JSON.parse(String(post?.body))).toEqual({ channelId: "ch", source: ["tip"], transactionOrderIds: ["ord1"] });
});

it("supports paging a custom OnlyFans list and looking up known IDs on the same read", async (): Promise<void> => {
	const fetchMock = vi.fn<typeof fetch>(async (): Promise<Response> => Response.json({ success: true, data: {}, nextOffset: null }));
	const client = new Posttu({ apiKey: "test", fetch: fetchMock });
	const page = { channelId: "ch", listId: "12345", offset: 5, limit: 10 };
	const known = { channelId: "ch", ids: ["1001", "1002"] };
	const result = await client.onlyfans.listsMembers(page);
	expectTypeOf(result.nextOffset).toEqualTypeOf<number | null | undefined>();
	expect(result.nextOffset).toBeNull();
	await client.onlyfans.listsMembers(known);
	const path = "/api/v1/onlyfans/lists/members";
	expect(isPosttuRead("POST", path)).toBe(true);
	expect(fetchMock.mock.calls.map(([url, init]) => [url, init?.method, init?.body])).toEqual(
		[page, known].map((body) => ["https://posttu.com" + path, "POST", JSON.stringify(body)]),
	);
});
