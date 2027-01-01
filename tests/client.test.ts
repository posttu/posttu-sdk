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

	it("types the automation list envelope and its linked channels", async (): Promise<void> => {
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValueOnce(
			createJsonResponse({ success: true, data: { automations: [] } }),
		);
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		const result = await client.automations.list();
		const ids: string[] = result.data.automations.flatMap((item) =>
			item.channelLinks.map((link) => link.channelId),
		);
		expect(result.success).toBe(true);
		expect(ids).toEqual([]);
		expect(mockFetch.mock.calls[0]?.[0]).toBe("https://posttu.com/api/v1/automations");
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
				fansly: { lockedText: [{ text: "Welcome gift", permissions: [{ price: 10 }] }] },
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
				fansly: { lockedText: [{ text: "Welcome gift", permissions: [{ price: 10 }] }] },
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

	it("does not replay platform writes after a gateway error or a lost response", async (): Promise<void> => {
		const lostResponse = new TypeError("Connection lost");
		const mockFetch = vi.fn<typeof fetch>()
			.mockResolvedValueOnce(createJsonResponse({ msg: "Gateway error" }, { status: 502 }))
			.mockRejectedValueOnce(lostResponse);
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch, maxRetries: 2 });
		const body = { channelId: "ch_1", tweetIds: ["101", "102"] };
		await expect(client.twitter.postsDelete(body)).rejects.toMatchObject({ status: 502, message: "Gateway error" });
		expect(mockFetch).toHaveBeenCalledTimes(1);
		await expect(client.request("POST", "/api/v1/twitter/posts/delete", { body })).rejects.toBe(lostResponse);
		expect(mockFetch).toHaveBeenCalledTimes(2);
	});

	it("keeps gateway status and request ID without echoing HTML", async (): Promise<void> => {
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValueOnce(new Response("<html>Proxy diagnostics</html>", {
			status: 502,
			statusText: "Bad Gateway",
			headers: { "content-type": "text/html", "x-request-id": "req_gateway" },
		}));
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		await expect(client.twitter.postsDelete({ channelId: "ch_1", tweetIds: "101" })).rejects.toMatchObject({
			message: "Posttu API error (502 Bad Gateway)", status: 502, requestId: "req_gateway",
		});
	});

	it("keeps partial receipts alongside structured details even with an explicit retry budget", async (): Promise<void> => {
		const details = { action: "check_status", items: [{ id: "102", outcome: "unconfirmed" }] };
		const mockFetch = vi.fn<typeof fetch>().mockResolvedValueOnce(createJsonResponse({
			error: "One post was deleted",
			code: "PARTIAL_WRITE",
			outcome: "partial_write",
			requestId: "req_body",
			partial: true,
			retryable: false,
			data: ["101"],
			details,
		}, { status: 502 }));
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		await expect(client.twitter.postsDelete({ channelId: "ch_1", tweetIds: ["101", "102"] }, { maxRetries: 2 }))
			.rejects.toMatchObject({
				code: "PARTIAL_WRITE",
				outcome: "partial_write",
				requestId: "req_body",
				partial: true,
				retryable: false,
				details: { ...details, data: ["101"] },
			});
		expect(mockFetch).toHaveBeenCalledTimes(1);
	});

	it.each([
		{ retryable: false },
		{ partial: true },
		{ outcome: "unconfirmed" },
		{ details: { retryable: false } },
	])("honors a retry veto on a transient read error %j", async (fields): Promise<void> => {
		const mockFetch = vi.fn<typeof fetch>(async () => createJsonResponse({
			error: "Requires review", retryAfterSeconds: 0.125, ...fields,
		}, { status: 503, headers: { "retry-after": "0.01", "x-request-id": "req_header" } }));
		const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
		await expect(client.listening.listKeywords()).rejects.toMatchObject({
			canRetry: false, retryAfterMs: 125, requestId: "req_header",
		});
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

it("keeps cancellation active after headers and never replays an unreadable error body", async (): Promise<void> => {
	const controller = new AbortController();
	const mockFetch = vi.fn<typeof fetch>(async (_, init) => {
		const response = new Response(null, { status: 503, headers: { "x-request-id": "req_1" } });
		response.text = async () => {
			controller.abort();
			if (!init?.signal?.aborted) return '{"error":"cancellation ignored"}';
			throw new Error("body interrupted");
		};
		return response;
	});
	const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
	await expect(client.twitter.postsDelete({ channelId: "ch", tweetIds: "1" }, { signal: controller.signal }))
		.rejects.toMatchObject({ status: 503, requestId: "req_1", canRetry: false });
	expect(mockFetch).toHaveBeenCalledTimes(1);
});

it("keeps the longest delay and the strictest outcome across both metadata levels", async (): Promise<void> => {
	const error = await PosttuApiError.fromResponse(createJsonResponse({
		retryAfter: 20, retryAfterSeconds: 11, outcome: "failed", retryable: true,
		details: { outcome: "unconfirmed", retryAfterSeconds: 1 },
	}, { status: 503, headers: { "retry-after": "7" } }), "POST", "/example");
	expect(error).toMatchObject({ retryAfterMs: 20000, canRetry: false, outcome: "unconfirmed" });
});

it("does not replay a write when an interrupted body could conceal a retry veto", async (): Promise<void> => {
	const mockFetch = vi.fn<typeof fetch>(async () => {
		const response = new Response(null, { status: 502 });
		response.text = async () => { throw new Error("interrupted"); };
		return response;
	});
	const client = new Posttu({ apiKey: "pt_test", fetch: mockFetch });
	await expect(client.twitter.postsDelete({ channelId: "ch", tweetIds: "1" }, { maxRetries: 1 }))
		.rejects.toMatchObject({ status: 502, retryable: false, canRetry: false });
	expect(mockFetch).toHaveBeenCalledTimes(1);
});

it("does not echo a truncated JSON error or retry without its receipts", async (): Promise<void> => {
	const error = await PosttuApiError.fromResponse(new Response('{"data":"private","partial":', {
		status: 502, headers: { "content-type": "application/json", "x-request-id": "req_partial" },
	}), "POST", "/api/v1/twitter/posts/delete");
	expect(error).toMatchObject({ status: 502, requestId: "req_partial", canRetry: false, outcome: "unconfirmed" });
	expect(error.message).not.toContain("private");
});
