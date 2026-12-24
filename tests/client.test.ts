import { afterEach, describe, expect, it, vi } from "vitest";
import { Posttu, PosttuApiError, createPosttuClient } from "../src/index";

function createJsonResponse(
	body: unknown,
	init: { status?: number; statusText?: string; headers?: Record<string, string> } = {},
): Response {
	return new Response(JSON.stringify(body), {
		status: init.status ?? 200,
		statusText: init.statusText ?? "OK",
		headers: {
			"content-type": "application/json",
			...(init.headers ?? {}),
		},
	});
}

function getProcessEnv(): Record<string, string | undefined> {
	const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
	if (!proc?.env) {
		throw new Error("Expected process.env in Vitest node environment");
	}
	return proc.env;
}

describe("Posttu client", () => {
	const env = getProcessEnv();
	const originalEnvKey = env.POSTTU_API_KEY;

	afterEach(() => {
		if (originalEnvKey === undefined) {
			delete env.POSTTU_API_KEY;
		} else {
			env.POSTTU_API_KEY = originalEnvKey;
		}
		vi.restoreAllMocks();
	});

	it("sends repeated template filters and accepts CSV queries", async (): Promise<void> => {
		const mockFetch = vi.fn<typeof fetch>().mockImplementation(async () => createJsonResponse({ success: true, data: { triggers: [{ id: "new_dm", label: "New direct message" }] } }));
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		const result = await client.automations.listTemplates({ platforms: ["BLUESKY", "MASTODON"], category: "comment_to_dm", triggers: ["new_dm", "new_comment"] });
		expect(result.data.triggers[0]?.id).toBe("new_dm");
		const query = new URL(String(mockFetch.mock.calls[0]?.[0])).searchParams;
		expect(query.getAll("triggers")).toEqual(["new_dm", "new_comment"]);
		expect(query.getAll("platforms")).toEqual(["BLUESKY", "MASTODON"]);
		expect(query.get("category")).toBe("comment_to_dm");
		await client.automations.listTemplates({ platforms: "TWITTER,BLUESKY", triggers: "rss" });
		expect(String(mockFetch.mock.calls[1]?.[0])).toContain("triggers=rss");
	});

	it("forwards both IDs to Fanvue fan insights", async (): Promise<void> => {
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(createJsonResponse({ success: true }));
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		const body = { channelId: "channel", creatorUserUuid: "creator", userUuid: "fan" };
		await client.fanvue.fansInsights(body);
		expect(String(mockFetch.mock.calls[0]?.[0])).toContain("/api/v1/fanvue/fans/insights");
		expect(JSON.parse(String(mockFetch.mock.calls[0]?.[1]?.body))).toEqual(body);
	});

	it.each(["started", "queued"] as const)("returns %s draft acceptance with a run ID", async (status): Promise<void> => {
		const receipt = { success: true, data: { runId: "run_1", status } };
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(createJsonResponse(receipt));
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		const result = await client.workflows.test("wf_1", { triggerPayload: { event: "release" } });
		expect(result.data.status).toBe(status);
		expect(result.data.runId).toBe("run_1");
		expect(mockFetch.mock.calls[0]?.[0]).toBe("https://posttu.com/api/v1/workflow/wf_1/test");
	});

	it("sends each supported RedGifs order unchanged", async (): Promise<void> => {
		const mockFetch = vi.fn<typeof fetch>().mockImplementation(async (): Promise<Response> =>
			createJsonResponse({ success: true, status: 200, data: { posts: [] } }),
		);
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		for (const order of ["new", "old", "recent", "best", "trending", "oldest"] as const) {
			const body = { channelId: "redgifs_abc123", order };
			await client.redgifs.postsList(body);
			expect(mockFetch.mock.calls.at(-1)?.[1]?.body).toBe(JSON.stringify(body));
		}
	});

	it("reads RedGifs pagination from data and surfaces creator verification errors", async (): Promise<void> => {
		const mockFetch = vi.fn<typeof fetch>()
			.mockResolvedValueOnce(createJsonResponse({
				success: true,
				status: 200,
				data: { posts: [], raw: [], total: 0, hasMore: false, nextCursor: null },
			}))
			.mockResolvedValueOnce(createJsonResponse({
				success: false,
				code: "VerifiedOnly",
				error: "This feature requires a verified creator account on RedGifs.",
			}, { status: 403 }));
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		const channelId = "redgifs_abc123";
		const { data } = await client.redgifs.postsList({ channelId, limit: 10, cursor: "2" });
		expect(data.posts).toEqual([]);
		expect(data.nextCursor).toBeNull();
		expect(mockFetch.mock.calls[0]?.[1]?.body).toBe(JSON.stringify({ channelId, limit: 10, cursor: "2" }));
		await expect(client.redgifs.analytics({ channelId })).rejects.toMatchObject({
			status: 403,
			code: "VerifiedOnly",
		});
	});

	it("throws when apiKey is missing and POSTTU_API_KEY is unset", () => {
		delete env.POSTTU_API_KEY;
		expect(() => new Posttu()).toThrow(/Posttu API key is required/i);
	});

	it("falls back to process.env.POSTTU_API_KEY when apiKey is omitted", async () => {
		env.POSTTU_API_KEY = "pt_env_secret_key";
		const mockFetch = vi.fn<typeof fetch>(async () =>
			createJsonResponse({ success: true, data: [] }),
		);

		const client = createPosttuClient({ fetch: mockFetch });
		await client.listening.listKeywords();

		expect(mockFetch).toHaveBeenCalledTimes(1);
		const [url, init] = mockFetch.mock.calls[0] ?? [];
		expect(url).toBe("https://posttu.com/api/v1/inbox/listening/keywords");
		const headers = init?.headers as Record<string, string>;
		expect(headers.Authorization).toBe("Bearer pt_env_secret_key");
	});

	it("sends Bearer Authorization, default headers, and trims baseUrl trailing slash", async () => {
		const mockFetch = vi.fn<typeof fetch>(async () =>
			createJsonResponse({ success: true, data: [] }),
		);

		const client = new Posttu({
			apiKey: "pt_live_123",
			baseUrl: "https://api.example.test///",
			defaultHeaders: { "X-Custom-Source": "sdk-test" },
			fetch: mockFetch,
		});

		await client.tags.list({ detailed: true });

		const [url, init] = mockFetch.mock.calls[0] ?? [];
		expect(url).toBe("https://api.example.test/api/v1/tags?detailed=true");
		expect(init?.method).toBe("GET");
		const headers = init?.headers as Record<string, string>;
		expect(headers.Authorization).toBe("Bearer pt_live_123");
		expect(headers.Accept).toBe("application/json");
		expect(headers["X-Custom-Source"]).toBe("sdk-test");
	});

	it("serializes query parameters cleanly for scrapers, inbox, and OnlyFans subscriber counts", async () => {
		const mockFetch = vi.fn<typeof fetch>(async () =>
			createJsonResponse({ success: true, data: {} }),
		);
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });

		await client.scrape.tiktok.profile({ handle: "charlidamelio" });
		await client.inbox.list({ limit: 25, isRead: false, cursor: undefined } as unknown as Parameters<
			typeof client.inbox.list
		>[0]);
		await client.onlyfans.subscribersCount({ channelId: "ch_of_42" });

		expect(mockFetch.mock.calls[0]?.[0]).toBe(
			"https://posttu.com/api/v1/scrape/tiktok/profile?handle=charlidamelio",
		);
		expect(mockFetch.mock.calls[1]?.[0]).toBe(
			"https://posttu.com/api/v1/inbox?limit=25&isRead=false",
		);
		expect(mockFetch.mock.calls[2]?.[0]).toBe(
			"https://posttu.com/api/v1/onlyfans/subscribers/count?channelId=ch_of_42",
		);
		expect(mockFetch.mock.calls[2]?.[1]?.method).toBe("GET");
		expect(mockFetch.mock.calls[2]?.[1]?.body).toBeUndefined();
	});

	it("sends typed JSON bodies for OnlyFans broadcast, Fansly DM, Fanvue DM, Posts create, and Listening keyword", async () => {
		const mockFetch = vi.fn<typeof fetch>(async () =>
			createJsonResponse({ success: true, data: { id: "ok_1" } }),
		);
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });

		// OnlyFans paywalled mass DM broadcast
		await client.broadcasts.create({
			channelFilters:[{platform:"ONLYFANS",channelId:"ch_of_1",list:["fans"]}],
			message: "Exclusive weekend drop!",
			price: 15,
			media: [{item:{id:"med_1",source:"POSTTU"}}],
		});

		// Fansly direct message
		await client.fansly.conversationsMessageSend({
			channelId: "ch_fansly_1",
			chatId: "chat_999",
			messageData: {
				message: "Thanks for subscribing!",
				price: 10,
			},
		});

		// Fanvue direct message
		await client.fanvue.conversationsMessageSend({
			channelId: "ch_fanvue_1",
			chatId: "fv_chat_1",
			messageData: {
				message: "Welcome to VIP!",
			},
		});

		// Multi-channel post creation
		await client.posts.create({
			postDetails: {
				base: {
					text: "Shipping @posttu/sdk v1.0!",
					timestamp: "2026-12-05T15:00:00.000Z",
					shouldPostImmediately: false,
				},
				channels: ["ch_x_1", "ch_li_2"],
			},
			isDraft: false,
		});

		// Social listening keyword creation
		await client.listening.createKeyword({
			name: "Posttu Brand",
			query: "posttu",
			negativeKeywords: ["hiring"],
			platforms: ["TWITTER", "REDDIT"],
		});

		expect(mockFetch).toHaveBeenCalledTimes(5);

		// Verify OnlyFans broadcast call
		expect(mockFetch.mock.calls[0]?.[0]).toBe("https://posttu.com/api/v1/broadcasts");
		expect(mockFetch.mock.calls[0]?.[1]?.method).toBe("POST");
		expect(JSON.parse(String(mockFetch.mock.calls[0]?.[1]?.body))).toEqual({
			channelFilters:[{platform:"ONLYFANS",channelId:"ch_of_1",list:["fans"]}],
			message: "Exclusive weekend drop!",
			price: 15,
			media: [{item:{id:"med_1",source:"POSTTU"}}],
		});

		// Verify Fansly DM call
		expect(mockFetch.mock.calls[1]?.[0]).toBe(
			"https://posttu.com/api/v1/fansly/conversations/message/send",
		);
		expect(JSON.parse(String(mockFetch.mock.calls[1]?.[1]?.body))).toEqual({
			channelId: "ch_fansly_1",
			chatId: "chat_999",
			messageData: {
				message: "Thanks for subscribing!",
				price: 10,
			},
		});

		// Verify Fanvue DM call
		expect(mockFetch.mock.calls[2]?.[0]).toBe(
			"https://posttu.com/api/v1/fanvue/conversations/message/send",
		);

		// Verify Posts create call
		expect(mockFetch.mock.calls[3]?.[0]).toBe("https://posttu.com/api/v1/posts/create");
		expect(JSON.parse(String(mockFetch.mock.calls[3]?.[1]?.body))).toMatchObject({
			isDraft: false,
			postDetails: {
				channels: ["ch_x_1", "ch_li_2"],
			},
		});

		// Verify Listening keyword call
		expect(mockFetch.mock.calls[4]?.[0]).toBe(
			"https://posttu.com/api/v1/inbox/listening/keywords",
		);
		expect(JSON.parse(String(mockFetch.mock.calls[4]?.[1]?.body))).toEqual({
			name: "Posttu Brand",
			query: "posttu",
			negativeKeywords: ["hiring"],
			platforms: ["TWITTER", "REDDIT"],
		});
	});

	it("interpolates path parameters and supports typed low-level request()", async () => {
		const mockFetch = vi.fn<typeof fetch>(async () =>
			createJsonResponse({ success: true, data: { id: "post/123" } }),
		);
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });

		await client.posts.get("post/123");
		await client.workflows.deleteStep("wkf_1", "step_2");
		await client.request("GET", "/api/v1/inbox/listening/keywords");
		await client.request("GET", "/api/v1/posts/{id}", {
			params: { id: "post_abc123" },
		});
		await client.request("POST", "/api/v1/onlyfans/account/me", {
			body: { channelId: "ch_of_9" },
		});

		expect(mockFetch.mock.calls[0]?.[0]).toBe("https://posttu.com/api/v1/posts/post%2F123");
		expect(mockFetch.mock.calls[1]?.[0]).toBe(
			"https://posttu.com/api/v1/workflow/wkf_1/step/step_2",
		);
		expect(mockFetch.mock.calls[1]?.[1]?.method).toBe("DELETE");
		expect(mockFetch.mock.calls[2]?.[0]).toBe(
			"https://posttu.com/api/v1/inbox/listening/keywords",
		);
		expect(mockFetch.mock.calls[3]?.[0]).toBe("https://posttu.com/api/v1/posts/post_abc123");
		expect(mockFetch.mock.calls[4]?.[0]).toBe("https://posttu.com/api/v1/onlyfans/account/me");
	});

	it("parses structured PosttuApiError with status, code, details, and requestId", async () => {
		const mockFetch = vi.fn<typeof fetch>(async () =>
			createJsonResponse(
				{
					success: false,
					error: "Daily post limit reached",
					code: "DAILY_LIMIT_EXCEEDED",
					details: { limit: 100, remaining: 0 },
				},
				{
					status: 402,
					statusText: "Payment Required",
					headers: { "x-request-id": "req_abc789" },
				},
			),
		);

		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch, maxRetries: 2 });

		let caught: unknown;
		try {
			await client.posts.create({
				postDetails: {
					base: { text: "Hello" },
					channels: ["ch_1"],
				},
			});
		} catch (err) {
			caught = err;
		}

		expect(caught).toBeInstanceOf(PosttuApiError);
		const apiErr = caught as PosttuApiError;
		expect(apiErr.status).toBe(402);
		expect(apiErr.method).toBe("POST");
		expect(apiErr.endpoint).toBe("/api/v1/posts/create");
		expect(apiErr.code).toBe("DAILY_LIMIT_EXCEEDED");
		expect(apiErr.message).toBe("Daily post limit reached");
		expect(apiErr.details).toEqual({ limit: 100, remaining: 0 });
		expect(apiErr.requestId).toBe("req_abc789");
		// Non-retryable 402 must not be retried
		expect(mockFetch).toHaveBeenCalledTimes(1);
	});

	it("retries 429 honoring Retry-After and succeeds when subsequent attempt returns 200", async () => {
		let attempts = 0;
		const mockFetch = vi.fn<typeof fetch>(async () => {
			attempts++;
			if (attempts === 1) {
				return createJsonResponse(
					{ success: false, error: "Rate limit exceeded" },
					{ status: 429, headers: { "Retry-After": "0.01" } },
				);
			}
			return createJsonResponse({ success: true, data: [{ id: "kw_1" }] });
		});

		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch, maxRetries: 2 });
		const result = await client.listening.listKeywords();

		expect(attempts).toBe(2);
		expect(result).toEqual({ success: true, data: [{ id: "kw_1" }] });
	});

	it("surfaces retryAfterMs on PosttuApiError when 429 retries are exhausted", async () => {
		const mockFetch = vi.fn<typeof fetch>(async () =>
			createJsonResponse(
				{ success: false, error: "Rate limit exceeded" },
				{ status: 429, headers: { "Retry-After": "60" } },
			),
		);

		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch, maxRetries: 0 });

		await expect(client.listening.listKeywords()).rejects.toMatchObject({
			name: "PosttuApiError",
			status: 429,
			retryAfterMs: 60_000,
			message: "Rate limit exceeded",
		});
	});

	it("retries transient 503 responses and succeeds on recovery", async () => {
		vi.spyOn(Math, "random").mockReturnValue(0);
		let attempts = 0;
		const mockFetch = vi.fn<typeof fetch>(async () => {
			attempts++;
			if (attempts === 1) {
				return new Response("Service Unavailable", { status: 503 });
			}
			return createJsonResponse({ success: true, data: { ok: true } });
		});

		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch, maxRetries: 1 });
		const res = await client.posts.list();

		expect(attempts).toBe(2);
		expect(res).toEqual({ success: true, data: { ok: true } });
	});
});

it("uses the broadcast job scope and does not retry ambiguous broadcast actions", async () => {
 const request=vi.fn(async (_url:string|URL|Request,_init?:RequestInit)=>createJsonResponse({success:false},{status:502}));
 const client=new Posttu({apiKey:"fake",fetch:request});
 await expect(client.broadcasts.resume({id:"job",scope:"single"})).rejects.toThrow();
 expect(request).toHaveBeenCalledTimes(1);
 expect(request.mock.calls[0]?.[0]).toBe("https://posttu.com/api/v1/broadcasts/resume");
 expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual({id:"job",scope:"single"});
});
