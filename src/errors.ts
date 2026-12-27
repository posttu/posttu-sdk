import { isPlatformPath, isPosttuRead } from "./retry";

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseRetryAfterMs(headerValue: string | null): number | undefined {
	if (!headerValue) return undefined;
	const trimmed = headerValue.trim();
	if (!trimmed || trimmed.startsWith("-")) return undefined;

	if (/^\d+(\.\d+)?$/.test(trimmed)) {
		const seconds = Number.parseFloat(trimmed);
		return Number.isFinite(seconds) && seconds >= 0 ? Math.ceil(seconds * 1000) : undefined;
	}

	const targetMs = Date.parse(trimmed);
	if (!Number.isNaN(targetMs)) {
		return Math.max(0, targetMs - Date.now());
	}

	return undefined;
}

const RETRYABLE_STATUS_CODES = new Set([429, 502, 503, 504]);

export interface PosttuApiErrorInit {
	status: number;
	endpoint: string;
	method: string;
	message: string;
	code?: string;
	details?: unknown;
	retryAfterMs?: number;
	requestId?: string;
	retryable?: boolean;
	partial?: boolean;
	outcome?: string;
}

/**
 * Structured error for HTTP failures and unsuccessful platform envelopes.
 */
export class PosttuApiError extends Error {
	public readonly status: number;
	public readonly endpoint: string;
	public readonly method: string;
	public readonly code: string | undefined;
	public readonly details: unknown;
	public readonly retryAfterMs: number | undefined;
	public readonly requestId: string | undefined;
	public readonly retryable: boolean | undefined;
	public readonly partial: boolean | undefined;
	public readonly outcome: string | undefined;

	/** A retry still requires a safe operation and available attempt budget. */
	public get canRetry(): boolean {
		return RETRYABLE_STATUS_CODES.has(this.status) &&
			this.retryable !== false && !this.partial &&
			this.outcome !== "partial_write" && this.outcome !== "partial_read" && this.outcome !== "unconfirmed" &&
			this.code !== "PARTIAL_WRITE" && this.code !== "UNCONFIRMED" &&
			this.code !== "DELIVERY_UNCONFIRMED" &&
			(this.retryAfterMs === undefined || this.retryAfterMs <= 2_147_483_647);
	}

	/** Consume the body once before deciding whether a transient HTTP status allows a retry. */
	public static async fromResponse(response: Response, method: string, endpoint: string): Promise<PosttuApiError> {
		let raw: string;
		try {
			raw = await response.text();
		} catch {
			return incompleteResponse(response, method, endpoint);
		}
		let parsed: unknown;
		try {
			parsed = JSON.parse(raw);
		} catch {
			if (raw.trimStart().startsWith("{") || raw.trimStart().startsWith("[")) return incompleteResponse(response, method, endpoint);
			// Preserve a text response for callers using legacy non-JSON routes.
			parsed = undefined;
		}
		return decodeError(response, method, endpoint, raw, parsed);
	}

	public constructor(init: PosttuApiErrorInit) {
		super(init.message);
		this.name = "PosttuApiError";
		this.status = init.status;
		this.endpoint = init.endpoint;
		this.method = init.method;
		this.code = init.code;
		this.details = init.details;
		this.retryAfterMs = init.retryAfterMs;
		this.requestId = init.requestId;
		this.retryable = init.retryable;
		this.partial = init.partial;
		this.outcome = init.outcome;
		Object.setPrototypeOf(this, new.target.prototype);
	}
}

// An interrupted body can hide a receipt or an instruction against replay.
function incompleteResponse(response: Response, method: string, endpoint: string): PosttuApiError {
	return new PosttuApiError({
		status: response.status, method, endpoint, retryable: false,
		code: isPlatformPath(endpoint) ? "PLATFORM_INVALID_RESPONSE" : undefined,
		message: "Could not read the Posttu response.",
		requestId: response.headers.get("x-request-id") ?? undefined,
		retryAfterMs: parseRetryAfterMs(response.headers.get("retry-after")),
		outcome: isPosttuRead(method, endpoint) ? undefined : "unconfirmed",
	});
}

function decodeError(response: Response, method: string, endpoint: string, raw: string, parsed: unknown): PosttuApiError {
	const body = isRecord(parsed) ? parsed : undefined;
	const isHtml = response.headers.get("content-type")?.includes("text/html") || raw.trimStart().startsWith("<");
	const message = [body?.error, body?.message, body?.msg, body || isHtml ? undefined : raw.trim()]
		.find((value): value is string => typeof value === "string" && Boolean(value.trim()));
	let details = body && "details" in body ? body.details : body;
	if (body && isRecord(body.details)) {
		// Keep legacy receipts visible when a server starts supplying structured details.
		const receipts = Object.fromEntries(
			[
				"data", "outcomes", "receipts", "messageIds", "messageId", "message_ids",
				"partial", "retryable", "required", "remaining", "requiredScope",
			]
				.filter((key) => Object.hasOwn(body, key))
				.map((key) => [key, body[key]]),
		);
		details = { ...receipts, ...body.details };
	}
	const info = isRecord(details) ? details : undefined;
	const retryable = info?.retryable === false ? false : body?.retryable ?? info?.retryable;
	const partial = info?.partial === true ? true : body?.partial ?? info?.partial;
	const outcome = [body?.outcome, info?.outcome].find(
		value => value === "partial_write" || value === "partial_read" || value === "unconfirmed",
	) ?? body?.outcome ?? info?.outcome;
	let retryAfterMs = parseRetryAfterMs(response.headers.get("retry-after"));
	for (const seconds of [body?.retryAfterSeconds, body?.retryAfter, info?.retryAfterSeconds, info?.retryAfter]) {
		if (typeof seconds === "number" && Number.isFinite(seconds) && seconds >= 0) {
			retryAfterMs = Math.max(retryAfterMs ?? 0, Math.ceil(seconds * 1000));
		}
	}
	return new PosttuApiError({
		status: response.status,
		endpoint,
		method,
		message: message ?? (response.ok ? "Platform request failed." : `Posttu API error (${response.status} ${response.statusText || "Error"})`),
		code: typeof body?.code === "string" ? body.code : undefined,
		details,
		retryable: typeof retryable === "boolean" ? retryable : undefined,
		partial: typeof partial === "boolean" ? partial : undefined,
		outcome: typeof outcome === "string" ? outcome : undefined,
		retryAfterMs,
		requestId: response.headers.get("x-request-id") ?? (typeof body?.requestId === "string" ? body.requestId : undefined),
	});
}

/** Decode successful HTTP responses identically in the SDK and raw CLI. */
export async function readPosttuSuccess(response: Response, method: string, endpoint: string): Promise<unknown> {
	if (response.status === 204 || response.status === 205) return undefined;
	const platform = isPlatformPath(endpoint);
	let raw: string;
	try {
		raw = await response.text();
	} catch (error) {
		if (!platform) throw error;
		throw incompleteResponse(response, method, endpoint);
	}
	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch {
		if (!platform) return raw || undefined;
	}
	if (!platform) return parsed;
	if (!isRecord(parsed) && !Array.isArray(parsed)) {
		throw incompleteResponse(response, method, endpoint);
	}
	// These OnlyFans operations spread a validated record whose status belongs to the post.
	const opaquePost = /^\/api\/v1\/onlyfans\/posts\/(?:get|item|update)\/?$/.test(endpoint) && isRecord(parsed) && parsed.success === true;
	if (!opaquePost && isRecord(parsed) && (parsed.success === false || (typeof parsed.status === "number" && parsed.status >= 400))) {
		throw decodeError(response, method, endpoint, raw, parsed);
	}
	return parsed;
}

export type WebhookVerificationErrorCode =
	| "MISSING_HEADERS"
	| "INVALID_SECRET"
	| "INVALID_TIMESTAMP"
	| "EXPIRED_TIMESTAMP"
	| "INVALID_SIGNATURE"
	| "INVALID_PAYLOAD";

/**
 * Error thrown when an incoming Posttu/Svix webhook fails signature or timestamp verification.
 */
export class PosttuWebhookVerificationError extends Error {
	public readonly code: WebhookVerificationErrorCode;

	public constructor(code: WebhookVerificationErrorCode, message: string) {
		super(message);
		this.name = "PosttuWebhookVerificationError";
		this.code = code;
		Object.setPrototypeOf(this, new.target.prototype);
	}
}
