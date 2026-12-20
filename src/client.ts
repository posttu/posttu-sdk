import type { PostDetail, UploadMedia } from "./generated/openapi";
import { PosttuApiError } from "./errors";
import {
	createPosttuNamespaces,
	type AutomationsNamespace,
	type BlueskyNamespace,
	type CalendarNamespace,
	type FacebookNamespace,
	type FanslyNamespace,
	type FanvueNamespace,
	type GoogleBusinessNamespace,
	type BroadcastsNamespace,
	type InboxNamespace,
	type InstagramNamespace,
	type LinkedinNamespace,
	type ListeningNamespace,
	type MastodonNamespace,
	type MediaNamespace,
	type OnlyfansNamespace,
	type PinterestNamespace,
	type PosttuNamespaces,
	type PosttuRequestOptions,
	type PostsNamespace,
	type ProfileNamespace,
	type RawRequest,
	type RedditNamespace,
	type RedgifsNamespace,
	type ScrapeNamespace,
	type SnapchatNamespace,
	type TagsNamespace,
	type ThreadsNamespace,
	type TiktokNamespace,
	type TwitterNamespace,
	type WebhooksNamespace,
	type WorkflowsNamespace,
	type YoutubeNamespace,
} from "./generated/namespaces";
import type { PosttuHttpMethod, PosttuOperation, PosttuPathForMethod } from "./generated/openapi";

export interface WaitForPublishOptions {
	/** Total time budget in milliseconds, including reads and backoff. Defaults to 120000. */
	timeoutMs?: number;
	signal?: AbortSignal;
}

export interface PublishWaitResult {
	id: string;
	statusUrl: string;
	outcome: "published" | "stopped" | "unconfirmed" | "timeout";
	post: PostDetail | null;
}

export interface PublishingPostsNamespace extends PostsNamespace {
	waitForPublish(id: string, options?: WaitForPublishOptions): Promise<PublishWaitResult>;
}

export interface PosttuClientOptions {
	/**
	 * Posttu API key (`Authorization: Bearer <apiKey>`).
	 * Falls back to `process.env.POSTTU_API_KEY` when omitted in Node/Bun runtimes.
	 */
	apiKey?: string;
	/** Base URL for the Posttu API. Defaults to `"https://posttu.com"`. */
	baseUrl?: string;
	/** Default request timeout in milliseconds. Defaults to `30000` (30s). */
	timeoutMs?: number;
	/** Maximum number of automatic retries on 429 and 502/503/504 responses. Defaults to `2`. */
	maxRetries?: number;
	/** Custom Fetch API implementation (defaults to `globalThis.fetch`). */
	fetch?: typeof globalThis.fetch;
	/** Default headers sent on every request. */
	defaultHeaders?: Record<string, string>;
}

type HasRequiredParams<Op> = "params" extends keyof Op ? true : false;
type HasRequiredQuery<Op> = "query" extends keyof Op ? (undefined extends Op["query"] ? false : true) : false;
type HasRequiredBody<Op> = "body" extends keyof Op ? (undefined extends Op["body"] ? false : true) : false;

type RequiresRequestInput<Op> =
	HasRequiredParams<Op> extends true
		? true
		: HasRequiredQuery<Op> extends true
			? true
			: HasRequiredBody<Op> extends true
				? true
				: false;

export type PosttuRequestInput<Op> = ("params" extends keyof Op
	? { params: Op["params"] }
	: { params?: never }) &
	("query" extends keyof Op
		? undefined extends Op["query"]
			? { query?: Op["query"] }
			: { query: Op["query"] }
		: { query?: never }) &
	("body" extends keyof Op
		? undefined extends Op["body"]
			? { body?: Op["body"] }
			: { body: Op["body"] }
		: { body?: never }) &
	PosttuRequestOptions;

type RequestArgsTuple<Op> =
	RequiresRequestInput<Op> extends true ? [input: PosttuRequestInput<Op>] : [input?: PosttuRequestInput<Op>];

const DEFAULT_BASE_URL = "https://posttu.com";
const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_RETRIES = 2;
const BASE_RETRY_DELAY_MS = 250;
const MAX_RETRY_JITTER_MS = 150;
const RETRYABLE_STATUS_CODES = new Set([429, 502, 503, 504]);

function readEnvApiKey(): string | undefined {
	const maybeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
	return maybeProcess?.env?.POSTTU_API_KEY;
}

function parseRetryAfterMs(headerValue: string | null): number | undefined {
	if (!headerValue) return undefined;
	const trimmed = headerValue.trim();
	if (!trimmed) return undefined;

	if (/^\d+(\.\d+)?$/.test(trimmed)) {
		const seconds = Number.parseFloat(trimmed);
		return Number.isFinite(seconds) && seconds >= 0 ? Math.round(seconds * 1000) : undefined;
	}

	const targetMs = Date.parse(trimmed);
	if (!Number.isNaN(targetMs)) {
		return Math.max(0, targetMs - Date.now());
	}

	return undefined;
}

function interpolatePath(template: string, params?: Record<string, string>): string {
	return template.replace(/\{([^}]+)\}/g, (_match, key: string) => {
		const value = params?.[key];
		if (value === undefined || value === "") {
			throw new Error(`Missing required path parameter "${key}" for endpoint "${template}".`);
		}
		return encodeURIComponent(String(value));
	});
}

function serializeQueryString(query: unknown): string {
	if (!query || typeof query !== "object") return "";
	const searchParams = new URLSearchParams();

	for (const [key, value] of Object.entries(query as Record<string, unknown>)) {
		if (value === undefined || value === null) continue;
		if (Array.isArray(value)) {
			for (const item of value) {
				if (item === undefined || item === null) continue;
				searchParams.append(key, String(item));
			}
			continue;
		}
		if (typeof value === "object") {
			searchParams.append(key, JSON.stringify(value));
			continue;
		}
		searchParams.append(key, String(value));
	}

	const serialized = searchParams.toString();
	return serialized ? `?${serialized}` : "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sleepWithAbort(delayMs: number, signal?: AbortSignal): Promise<void> {
	if (delayMs <= 0) return Promise.resolve();
	return new Promise<void>((resolve, reject) => {
		if (signal?.aborted) {
			reject(signal.reason instanceof Error ? signal.reason : new Error("Request aborted"));
			return;
		}

		const onAbort = (): void => {
			clearTimeout(timer);
			reject(signal?.reason instanceof Error ? signal.reason : new Error("Request aborted"));
		};

		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, delayMs);

		signal?.addEventListener("abort", onAbort, { once: true });
	});
}

function createAttemptSignal(
	timeoutMs: number,
	userSignal?: AbortSignal,
): { signal: AbortSignal; cleanup: () => void } {
	const controller = new AbortController();
	let timeoutId: ReturnType<typeof setTimeout> | undefined;

	const onUserAbort = (): void => {
		controller.abort(userSignal?.reason instanceof Error ? userSignal.reason : new Error("Request aborted"));
	};

	if (userSignal) {
		if (userSignal.aborted) {
			onUserAbort();
		} else {
			userSignal.addEventListener("abort", onUserAbort, { once: true });
		}
	}

	if (timeoutMs > 0 && Number.isFinite(timeoutMs)) {
		timeoutId = setTimeout(() => {
			controller.abort(new Error(`Posttu request timed out after ${timeoutMs}ms`));
		}, timeoutMs);
	}

	return {
		signal: controller.signal,
		cleanup: (): void => {
			if (timeoutId !== undefined) clearTimeout(timeoutId);
			userSignal?.removeEventListener("abort", onUserAbort);
		},
	};
}

/**
 * TypeScript client for the Posttu REST API.
 *
 * Supports the public REST operations across 29 domain namespaces
 * (OnlyFans, Fansly, Fanvue, X/Twitter, Instagram, LinkedIn, TikTok, YouTube,
 * Threads, Bluesky, Facebook, Pinterest, Reddit, Snapchat, Mastodon, Google Business,
 * RedGifs, Posts, Calendar, Media, Tags, Inbox, Social Listening, Workflows, Profile,
 * and 164 public Scrapers) with zero runtime dependencies.
 */
export class Posttu implements PosttuNamespaces {
	private readonly apiKey: string;
	private readonly baseUrl: string;
	private readonly timeoutMs: number;
	private readonly maxRetries: number;
	private readonly fetchImpl: typeof globalThis.fetch;
	private readonly defaultHeaders: Record<string, string>;

	public readonly posts: PublishingPostsNamespace;
	public readonly calendar: CalendarNamespace;
	public readonly media: MediaNamespace;
	public readonly tags: TagsNamespace;
	public readonly inbox: InboxNamespace;
	public readonly broadcasts: BroadcastsNamespace;
	public readonly listening: ListeningNamespace;
	public readonly automations: AutomationsNamespace;
	public readonly webhooks: WebhooksNamespace;
	public readonly workflows: WorkflowsNamespace;
	public readonly profile: ProfileNamespace;
	public readonly onlyfans: OnlyfansNamespace;
	public readonly fansly: FanslyNamespace;
	public readonly fanvue: FanvueNamespace;
	public readonly twitter: TwitterNamespace;
	public readonly instagram: InstagramNamespace;
	public readonly linkedin: LinkedinNamespace;
	public readonly tiktok: TiktokNamespace;
	public readonly youtube: YoutubeNamespace;
	public readonly threads: ThreadsNamespace;
	public readonly bluesky: BlueskyNamespace;
	public readonly facebook: FacebookNamespace;
	public readonly pinterest: PinterestNamespace;
	public readonly reddit: RedditNamespace;
	public readonly snapchat: SnapchatNamespace;
	public readonly mastodon: MastodonNamespace;
	public readonly googleBusiness: GoogleBusinessNamespace;
	public readonly redgifs: RedgifsNamespace;
	public readonly scrape: ScrapeNamespace;

	public constructor(options: PosttuClientOptions = {}) {
		const resolvedKey = (options.apiKey ?? readEnvApiKey() ?? "").trim();
		if (!resolvedKey) {
			throw new Error(
				"Posttu API key is required. Pass `{ apiKey }` to `new Posttu(...)` or set the `POSTTU_API_KEY` environment variable.",
			);
		}

		const fetchFn = options.fetch ?? globalThis.fetch;
		if (typeof fetchFn !== "function") {
			throw new Error("No Fetch API implementation found. Use Node 18+ or pass a custom `fetch` option.");
		}

		this.apiKey = resolvedKey;
		this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
		this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
		this.maxRetries = Math.max(0, options.maxRetries ?? DEFAULT_MAX_RETRIES);
		this.fetchImpl = fetchFn;
		this.defaultHeaders = { ...(options.defaultHeaders ?? {}) };

		const namespaces = createPosttuNamespaces(
			<TResponse>(req: RawRequest): Promise<TResponse> => this.executeRaw<TResponse>(req),
		);

		this.posts = { ...namespaces.posts, waitForPublish: this.waitForPublish.bind(this) };
		this.calendar = namespaces.calendar;
		this.media = namespaces.media;
		this.tags = namespaces.tags;
		this.inbox = namespaces.inbox;
		this.broadcasts = namespaces.broadcasts;
		this.listening = namespaces.listening;
		this.automations = namespaces.automations;
		this.webhooks = namespaces.webhooks;
		this.workflows = namespaces.workflows;
		this.profile = namespaces.profile;
		this.onlyfans = namespaces.onlyfans;
		this.fansly = namespaces.fansly;
		this.fanvue = namespaces.fanvue;
		this.twitter = namespaces.twitter;
		this.instagram = namespaces.instagram;
		this.linkedin = namespaces.linkedin;
		this.tiktok = namespaces.tiktok;
		this.youtube = namespaces.youtube;
		this.threads = namespaces.threads;
		this.bluesky = namespaces.bluesky;
		this.facebook = namespaces.facebook;
		this.pinterest = namespaces.pinterest;
		this.reddit = namespaces.reddit;
		this.snapchat = namespaces.snapchat;
		this.mastodon = namespaces.mastodon;
		this.googleBusiness = namespaces.googleBusiness;
		this.redgifs = namespaces.redgifs;
		this.scrape = namespaces.scrape;
	}

	/** Read one target until publication, a required action, or the caller's deadline. Never submits a post. */
	private async waitForPublish(id: string, options: WaitForPublishOptions = {}): Promise<PublishWaitResult> {
		const timeoutMs = options.timeoutMs ?? 120_000;
		if (!id.trim()) throw new TypeError("A post ID is required");
		if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 2_147_483_647) {
			throw new RangeError("Set a positive timeout of at most 2147483647 milliseconds");
		}
		const { signal, cleanup } = createAttemptSignal(timeoutMs, options.signal);
		const statusUrl = this.baseUrl + "/api/v1/posts/" + encodeURIComponent(id);
		let post: PostDetail | null = null;
		const result = (outcome: PublishWaitResult["outcome"]): PublishWaitResult => ({
			id, statusUrl, outcome, post,
		});
		const poll = async (): Promise<PublishWaitResult> => {
			let backoff = 1_000;
			while (!signal.aborted) {
				let delay = backoff;
				try {
					const response = await this.posts.get(id, { signal, maxRetries: 0 });
					const target = response?.data?.posts?.find((row) => row.id === id);
					if (!target?.publishing) return result("unconfirmed");
					if (!post || target.publishing.revision >= post.publishing.revision) post = target;
					const { phase, nextAction, checkAfter, nextAttemptAt } = post.publishing;
					if (phase === "published") return result("published");
					if (["verifying", "unknown", "delayed"].includes(phase)) return result("unconfirmed");
					if (nextAction !== "wait") return result("stopped");
					if (!["queued", "publishing", "scheduled", "preparing_media", "retry_scheduled"].includes(phase)) {
						return result("unconfirmed");
					}
					const nextRead = checkAfter ?? nextAttemptAt ?? (phase === "scheduled" ? post.scheduledFor : null);
					if (nextRead && Number.isFinite(Date.parse(nextRead))) {
						delay = Math.max(delay, Date.parse(nextRead) - Date.now());
					}
				} catch (error: unknown) {
					if (signal.aborted) break;
					if (error instanceof PosttuApiError) {
						if (error.status === 404) return result("unconfirmed");
						if (!RETRYABLE_STATUS_CODES.has(error.status)) throw error;
						delay = Math.max(delay, error.retryAfterMs ?? (error.status === 429 ? 60_000 : 0));
					} else {
						return result("unconfirmed");
					}
				}
				await sleepWithAbort(Math.min(delay, timeoutMs), signal);
				backoff = Math.min(15_000, backoff * 2);
			}
			return result("timeout");
		};
		// A custom fetch implementation or body reader might ignore cancellation.
		let finish: () => void = () => {};
		const deadline = new Promise<PublishWaitResult>((resolve, reject) => {
			finish = () => options.signal?.aborted ? reject(signal.reason) : resolve(result("timeout"));
			if (signal.aborted) finish();
			else signal.addEventListener("abort", finish, { once: true });
		});
		try {
			return await Promise.race([deadline, poll()]);
		} finally {
			signal.removeEventListener("abort", finish);
			cleanup();
		}
	}

	/** Upload raw bytes and wait for standalone verification. Never forward API headers to storage. */
	public async uploadMedia(
		file: Blob,
		input: Omit<UploadMedia, "bytes">,
		options: { signal?: AbortSignal; timeoutMs?: number } = {},
	): Promise<{ mediaId: string; status: "LIVE" }> {
		const timeout = options.timeoutMs ?? 120000;
		if (!Number.isFinite(timeout) || timeout <= 0) throw new RangeError("Set a positive upload timeout");
		const { signal, cleanup } = createAttemptSignal(timeout, options.signal);
		const request = { signal, maxRetries: 0 };
		let mediaId: string | undefined;
		try {
			const signed = await this.media.upload({ ...input, bytes: file.size }, request);
			mediaId = signed.mediaId;
			const response = await this.fetchImpl(signed.url, {
				method: "PUT",
				headers: { "Content-Type": input.contentType, "If-None-Match": "*" },
				body: file,
				credentials: "omit",
				redirect: "error",
				signal,
			});
			if (!response.ok) throw new Error("Storage PUT failed (" + response.status + ")");
			const result = await this.media.finalize({ mediaIds: [mediaId] }, request);
			const asset = result.data.find((item) => item.id === mediaId);
			if (!asset?.exists || asset.status === "NOT_FOUND" || asset.status === "FAILED")
				throw new Error("Verification failed for " + mediaId);
			if (asset.status === "LIVE") return { mediaId, status: "LIVE" };
			let delay = 1000;
			for (let attempt = 0; attempt < 30; attempt++) {
				await sleepWithAbort(delay, signal);
				delay = Math.min(10000, delay * 2);
				try {
					const state = await this.media.status(mediaId, request);
					if (state.status === "LIVE") return { mediaId, status: "LIVE" };
					if (state.status === "FAILED")
						throw new Error((state.reason ?? "Verification failed") + " for " + mediaId);
				} catch (error) {
					if (!(error instanceof PosttuApiError) || error.status !== 429) throw error;
					delay = Math.max(delay, error.retryAfterMs ?? 60000);
				}
			}
			throw new Error("Verification timed out for " + mediaId);
		} catch (error) {
			if (error instanceof Error && mediaId) Object.assign(error, { mediaId });
			throw error;
		} finally {
			cleanup();
		}
	}

	/**
	 * Executes a strictly typed low-level request against any Posttu OpenAPI endpoint.
	 *
	 * @param method - HTTP method (`GET`, `POST`, `PATCH`, `DELETE`, `PUT`).
	 * @param path - OpenAPI path template (e.g. `"/api/v1/broadcasts"`).
	 * @param args - Optional path params, query params, JSON body, and per-request overrides.
	 * @returns Typed response payload matching the OpenAPI specification.
	 */
	public request<M extends PosttuHttpMethod, P extends PosttuPathForMethod<M>>(
		method: M,
		path: P,
		...args: RequestArgsTuple<PosttuOperation<M, P>>
	): Promise<PosttuOperation<M, P>["response"]> {
		const input = args[0] as
			| (PosttuRequestOptions & {
					params?: Record<string, string>;
					query?: unknown;
					body?: unknown;
			  })
			| undefined;

		return this.executeRaw<PosttuOperation<M, P>["response"]>({
			method,
			path,
			params: input?.params,
			query: input?.query,
			body: input?.body,
			options: input
				? {
						headers: input.headers,
						signal: input.signal,
						timeoutMs: input.timeoutMs,
						maxRetries: input.maxRetries,
					}
				: undefined,
		});
	}

	private async executeRaw<TResponse>(req: RawRequest): Promise<TResponse> {
		const resolvedPath = interpolatePath(req.path, req.params);
		const queryString = serializeQueryString(req.query);
		const url = `${this.baseUrl}${resolvedPath}${queryString}`;

		// A write can succeed remotely even if the caller never receives its response.
		const avoidReplay =
			(req.method !== "GET" && req.path.startsWith("/api/v1/posts/")) ||
			(req.method === "POST" &&
				(req.path === "/api/v1/webhooks" ||
					req.path === "/api/media/upload" ||
					req.path.startsWith("/api/v1/broadcasts/") ||
					/\/(send(?:-message|-mass-message)?|broadcasts)$/.test(req.path)));
		const maxRetries = Math.max(0, req.options?.maxRetries ?? (avoidReplay ? 0 : this.maxRetries));
		const timeoutMs = req.options?.timeoutMs ?? this.timeoutMs;
		const userSignal = req.options?.signal;

		const headers: Record<string, string> = {
			Accept: "application/json",
			...this.defaultHeaders,
			...(req.options?.headers ?? {}),
			Authorization: `Bearer ${this.apiKey}`,
		};

		const hasBody = req.method !== "GET" && req.body !== undefined;
		if (hasBody && !Object.keys(headers).some((k) => k.toLowerCase() === "content-type")) {
			headers["Content-Type"] = "application/json";
		}

		const serializedBody = hasBody ? JSON.stringify(req.body) : undefined;

		for (let attempt = 0; ; attempt++) {
			const { signal, cleanup } = createAttemptSignal(timeoutMs, userSignal);
			let response: Response;

			try {
				response = await this.fetchImpl(url, {
					method: req.method,
					headers,
					body: serializedBody,
					signal,
				});
			} catch (err: unknown) {
				cleanup();
				const canRetryNetwork = attempt < maxRetries && !userSignal?.aborted;
				if (!canRetryNetwork) {
					throw err;
				}
				const delayMs = this.computeBackoffMs(attempt);
				await sleepWithAbort(delayMs, userSignal);
				continue;
			}

			cleanup();

			const retryAfterMs = parseRetryAfterMs(response.headers.get("retry-after"));

			if (response.ok) {
				if (response.status === 204) {
					return undefined as TResponse;
				}
				const text = await response.text();
				if (!text) {
					return undefined as TResponse;
				}
				try {
					return JSON.parse(text) as TResponse;
				} catch {
					return text as TResponse;
				}
			}

			if (RETRYABLE_STATUS_CODES.has(response.status) && attempt < maxRetries) {
				const delayMs =
					response.status === 429 && retryAfterMs !== undefined
						? retryAfterMs
						: this.computeBackoffMs(attempt);
				await sleepWithAbort(delayMs, userSignal);
				continue;
			}

			throw await this.buildApiError(response, req.method, resolvedPath, retryAfterMs);
		}
	}

	private computeBackoffMs(attempt: number): number {
		const exponential = BASE_RETRY_DELAY_MS * 2 ** attempt;
		const jitter = Math.floor(Math.random() * MAX_RETRY_JITTER_MS);
		return exponential + jitter;
	}

	private async buildApiError(
		response: Response,
		method: string,
		endpoint: string,
		retryAfterMs: number | undefined,
	): Promise<PosttuApiError> {
		let rawText = "";
		try {
			rawText = await response.text();
		} catch {
			rawText = "";
		}

		let parsed: unknown;
		if (rawText) {
			try {
				parsed = JSON.parse(rawText);
			} catch {
				parsed = undefined;
			}
		}

		let message = `Posttu API error (${response.status} ${response.statusText || "Error"})`;
		let code: string | undefined;
		let details: unknown;

		if (isRecord(parsed)) {
			if (typeof parsed.error === "string" && parsed.error.trim()) {
				message = parsed.error;
			} else if (typeof parsed.message === "string" && parsed.message.trim()) {
				message = parsed.message;
			}

			if (typeof parsed.code === "string") {
				code = parsed.code;
			}

			if ("details" in parsed) {
				details = parsed.details;
			} else {
				details = parsed;
			}
		} else if (rawText.trim()) {
			message = rawText.trim();
		}

		const requestId = response.headers.get("x-request-id") ?? undefined;

		return new PosttuApiError({
			status: response.status,
			endpoint,
			method,
			code,
			message,
			details,
			retryAfterMs,
			requestId,
		});
	}
}

/**
 * Convenience factory function for instantiating a {@link Posttu} client.
 */
export function createPosttuClient(options: PosttuClientOptions = {}): Posttu {
	return new Posttu(options);
}
