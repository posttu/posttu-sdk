import { validClipperResponse } from "./clipper-receipts";
import { platformWriteFields } from "./generated/namespaces";
import { clipperPolicy, isPlatformPath, isPosttuRead } from "./retry";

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

/** Server idempotency metadata. Storage status is independent of provider delivery. */
export interface PosttuReceipt {
	readonly method: string;
	readonly endpoint: string;
	readonly replayed: boolean;
	readonly status?: "unconfirmed";
	readonly requestId?: string;
	readonly originalRequestId?: string;
}

/** Only recognized receipt headers are exposed, never the key or credential headers. */
export function readPosttuReceipt(
	response: Response,
	method: string,
	endpoint: string,
): PosttuReceipt | undefined {
	const replayed = response.headers.get("idempotency-replayed") === "true";
	const unconfirmed = response.headers.get("idempotency-status") === "unconfirmed";
	const originalRequestId = response.headers.get("idempotency-original-request-id");
	if (!replayed && !unconfirmed && !originalRequestId) return undefined;
	const requestId = response.headers.get("x-request-id");
	return {
		method,
		endpoint,
		replayed,
		...(unconfirmed ? { status: "unconfirmed" } : {}),
		...(originalRequestId ? { originalRequestId } : {}),
		...(requestId ? { requestId } : {}),
	};
}

export interface PosttuApiErrorInit {
	receipt?: PosttuReceipt;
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
	public readonly receipt: PosttuReceipt | undefined;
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
		return !this.receipt && RETRYABLE_STATUS_CODES.has(this.status) &&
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
		this.receipt = init.receipt;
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
		receipt: readPosttuReceipt(response, method, endpoint),
		status: response.status, method, endpoint, retryable: false,
		code: clipperPolicy(method, endpoint) ? "CLIPPER_INVALID_RESPONSE" : isPlatformPath(endpoint) ? "PLATFORM_INVALID_RESPONSE" : undefined,
		message: clipperPolicy(method, endpoint) && !isPosttuRead(method, endpoint)
			? "Posttu did not confirm this Clipper command. Check the operation or retry with the identical key and input."
			: isPosttuRead(method, endpoint)
			? "Could not read the Posttu response."
			: "Posttu did not confirm this write. Check the destination before sending again.",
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
		receipt: readPosttuReceipt(response, method, endpoint),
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
export async function readPosttuSuccess(
	response: Response,
	method: string,
	endpoint: string,
	onReceipt?: (receipt: PosttuReceipt) => void,
	sentBody?: string,
): Promise<unknown> {
	const payload = await decodeSuccess(response, method, endpoint, sentBody);
	const receipt = readPosttuReceipt(response, method, endpoint);
	if (receipt && onReceipt) {
		// Telemetry must not turn a confirmed action into a failed write. Handle
		// rejected promises without making delivery wait for an async observer.
		try {
			void Promise.resolve(onReceipt(receipt)).catch(() => undefined);
		} catch {
			// Synchronous observers have the same non-fatal semantics.
		}
	}
	return payload;
}

function isOnlyFansReceiptId(value: unknown): boolean {
	return typeof value === "string"
		? /^[A-Za-z0-9_-]{1,128}$/.test(value) && !/^0+$/.test(value)
		: typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function hasFanslyReceipt(path: string, data: unknown): boolean {
	const valid = (id: unknown) => typeof id === "string"
		? /^[\w.-]{1,256}$/.test(id) && !/^0+$/.test(id)
		: typeof id === "number" && Number.isSafeInteger(id) && id > 0;
	switch (path) {
		case "/api/v1/fansly/conversations/message/send":
			return isRecord(data) && (valid(data.id) || (isRecord(data.response) && valid(data.response.id)));
		case "/api/v1/fansly/posts/comments/create":
		case "/api/v1/fansly/posts/reply/create":
		case "/api/v1/fansly/posts/edit":
			return isRecord(data) && (valid(data.id) || valid(data.postId));
		default:
			return true;
	}
}

async function decodeSuccess(response: Response, method: string, endpoint: string, sentBody?: string): Promise<unknown> {
	const path = endpoint.split(/[?#]/, 1)[0]!.replace(/\/$/, "");
	const clipper = clipperPolicy(method, path);
	const required = method === "POST" ? platformWriteFields[path] : undefined;
	if (response.status === 204 || response.status === 205) {
		if (required || clipper) throw incompleteResponse(response, method, endpoint);
		return undefined;
	}
	const platform = isPlatformPath(path);
	let raw: string;
	try {
		raw = await response.text();
	} catch (error) {
		if (!platform && !clipper) throw error;
		throw incompleteResponse(response, method, endpoint);
	}
	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch {
		if (!platform && !clipper) return raw || undefined;
	}
	if (clipper) {
		if (isRecord(parsed) && parsed.success === false) {
			throw decodeError(response, method, endpoint, raw, parsed);
		}
		const data = isRecord(parsed) && parsed.success === true ? parsed.data : null;
		if (!validClipperResponse(clipper, path, data, sentBody)) {
			throw incompleteResponse(response, method, endpoint);
		}
		return parsed;
	}
	if (!platform) return parsed;
	if (!isRecord(parsed) && !Array.isArray(parsed)) {
		throw incompleteResponse(response, method, endpoint);
	}
	// These OnlyFans operations spread a validated record whose status belongs to the post.
	const opaquePost =
		/^\/api\/v1\/onlyfans\/posts\/(?:get|item|update)$/.test(path) &&
		isRecord(parsed) &&
		parsed.success === true;
	if (
		!opaquePost &&
		isRecord(parsed) &&
		(parsed.success === false || (!required && typeof parsed.status === "number" && parsed.status >= 400))
	) {
		throw decodeError(response, method, endpoint, raw, parsed);
	}
	if (required) {
		if (
			!isRecord(parsed) ||
			parsed.success !== true ||
			required.some((field) => !Object.hasOwn(parsed, field)) ||
			!hasFanslyReceipt(path, parsed.data) ||
			(required.includes("id") && !isOnlyFansReceiptId(parsed.id)) ||
			(path === "/api/v1/onlyfans/conversations/message/send" &&
				(!isRecord(parsed.data) || !isOnlyFansReceiptId(parsed.data.id)))
		) {
			throw incompleteResponse(response, method, endpoint);
		}
		if (!opaquePost) {
			if (
				parsed.partial === true ||
				parsed.code === "PARTIAL_WRITE" ||
				parsed.outcome === "partial_write" ||
				parsed.code === "UNCONFIRMED" ||
				parsed.outcome === "unconfirmed"
			) {
				throw decodeError(response, method, endpoint, raw, parsed);
			}
			const status = parsed.status;
			const expectsStatus =
				required.includes("status") || (path.startsWith("/api/v1/onlyfans/") && status !== undefined);
			if (
				parsed.error ||
				(typeof status === "number" && status >= 400) ||
				(expectsStatus &&
					(typeof status !== "number" ||
						!Number.isInteger(status) ||
						status < 200 ||
						status >= 300 ||
						(path.startsWith("/api/v1/redgifs/") && status !== 200)))
			) {
				throw incompleteResponse(response, method, endpoint);
			}
		}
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
