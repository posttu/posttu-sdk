export interface PosttuApiErrorInit {
	status: number;
	endpoint: string;
	method: string;
	message: string;
	code?: string;
	details?: unknown;
	retryAfterMs?: number;
	requestId?: string;
}

/**
 * Structured error thrown when the Posttu API returns a non-2xx response.
 */
export class PosttuApiError extends Error {
	public readonly status: number;
	public readonly endpoint: string;
	public readonly method: string;
	public readonly code: string | undefined;
	public readonly details: unknown;
	public readonly retryAfterMs: number | undefined;
	public readonly requestId: string | undefined;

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
		Object.setPrototypeOf(this, new.target.prototype);
	}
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
