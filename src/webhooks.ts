import { PosttuWebhookVerificationError } from "./errors";

export type WebhookHeadersInput =
	| Headers
	| Record<string, string | readonly string[] | undefined>;

export interface VerifyWebhookSignatureOptions {
	/** Exact raw request body string or bytes (do not parse/re-stringify JSON before verification). */
	payload: string | Uint8Array;
	/** Request headers containing `svix-id`, `svix-timestamp`, and `svix-signature`. */
	headers: WebhookHeadersInput;
	/** Signing secret from Posttu webhook settings (with or without `whsec_` prefix). */
	secret: string;
	/** Maximum allowed age/skew of `svix-timestamp` in seconds. Defaults to 300 (5 minutes). Set to 0 to disable. */
	toleranceSeconds?: number;
	/** Optional current Unix timestamp in seconds (primarily for deterministic testing). */
	nowSeconds?: number;
}

export interface ComputeSvixSignatureOptions {
	id: string;
	timestamp: string | number;
	payload: string | Uint8Array;
	secret: string;
}

const DEFAULT_TOLERANCE_SECONDS = 300;
const BASE64_ALPHABET =
	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function getHeaderValue(headers: WebhookHeadersInput, name: string): string | undefined {
	const target = name.toLowerCase();
	if (typeof Headers !== "undefined" && headers instanceof Headers) {
		const value = headers.get(target);
		return value ?? undefined;
	}
	for (const [key, rawValue] of Object.entries(headers)) {
		if (key.toLowerCase() !== target) continue;
		if (typeof rawValue === "string") return rawValue;
		if (Array.isArray(rawValue) && rawValue.length > 0) {
			const first = rawValue[0];
			return typeof first === "string" ? first : undefined;
		}
	}
	return undefined;
}

/**
 * Pure-JS Base64 decoder that runs identically across Node 18+, Bun, Deno,
 * Cloudflare Workers, Vercel Edge, and browsers with zero Node-only globals.
 */
function decodeBase64(input: string): Uint8Array {
	const cleaned = input.replace(/\s+/g, "");
	if (cleaned.length === 0 || cleaned.length % 4 !== 0) {
		throw new PosttuWebhookVerificationError(
			"INVALID_SECRET",
			"Webhook signing secret is not valid Base64.",
		);
	}

	const lookup = new Int16Array(128).fill(-1);
	for (let i = 0; i < BASE64_ALPHABET.length; i++) {
		lookup[BASE64_ALPHABET.charCodeAt(i)] = i;
	}

	let padding = 0;
	if (cleaned.endsWith("==")) padding = 2;
	else if (cleaned.endsWith("=")) padding = 1;

	const outputLength = (cleaned.length / 4) * 3 - padding;
	const bytes = new Uint8Array(outputLength);
	let outIdx = 0;

	for (let i = 0; i < cleaned.length; i += 4) {
		const c0 = cleaned.charCodeAt(i);
		const c1 = cleaned.charCodeAt(i + 1);
		const c2 = cleaned.charCodeAt(i + 2);
		const c3 = cleaned.charCodeAt(i + 3);

		const v0 = c0 < 128 ? (lookup[c0] ?? -1) : -1;
		const v1 = c1 < 128 ? (lookup[c1] ?? -1) : -1;
		const isPad2 = cleaned[i + 2] === "=";
		const isPad3 = cleaned[i + 3] === "=";
		const v2 = isPad2 ? 0 : c2 < 128 ? (lookup[c2] ?? -1) : -1;
		const v3 = isPad3 ? 0 : c3 < 128 ? (lookup[c3] ?? -1) : -1;

		if (v0 < 0 || v1 < 0 || v2 < 0 || v3 < 0) {
			throw new PosttuWebhookVerificationError(
				"INVALID_SECRET",
				"Webhook signing secret contains invalid Base64 characters.",
			);
		}

		const triple = (v0 << 18) | (v1 << 12) | (v2 << 6) | v3;
		if (outIdx < outputLength) bytes[outIdx++] = (triple >> 16) & 0xff;
		if (outIdx < outputLength) bytes[outIdx++] = (triple >> 8) & 0xff;
		if (outIdx < outputLength) bytes[outIdx++] = triple & 0xff;
	}

	return bytes;
}

function encodeBase64(bytes: Uint8Array): string {
	let result = "";
	for (let i = 0; i < bytes.length; i += 3) {
		const b0 = bytes[i] ?? 0;
		const hasB1 = i + 1 < bytes.length;
		const hasB2 = i + 2 < bytes.length;
		const b1 = hasB1 ? (bytes[i + 1] ?? 0) : 0;
		const b2 = hasB2 ? (bytes[i + 2] ?? 0) : 0;

		const triple = (b0 << 16) | (b1 << 8) | b2;
		result += BASE64_ALPHABET[(triple >> 18) & 0x3f] ?? "";
		result += BASE64_ALPHABET[(triple >> 12) & 0x3f] ?? "";
		result += hasB1 ? (BASE64_ALPHABET[(triple >> 6) & 0x3f] ?? "") : "=";
		result += hasB2 ? (BASE64_ALPHABET[triple & 0x3f] ?? "") : "=";
	}
	return result;
}

function decodeSecretKey(secret: string): Uint8Array {
	const trimmed = secret.trim();
	if (!trimmed) {
		throw new PosttuWebhookVerificationError(
			"INVALID_SECRET",
			"Webhook signing secret must not be empty.",
		);
	}
	const rawBase64 = trimmed.startsWith("whsec_") ? trimmed.slice("whsec_".length) : trimmed;
	return decodeBase64(rawBase64);
}

function toUtf8String(payload: string | Uint8Array): string {
	if (typeof payload === "string") return payload;
	return new TextDecoder().decode(payload);
}

/**
 * Constant-time byte comparison to prevent timing side-channel leaks when checking HMAC signatures.
 */
function timingSafeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
	const maxLen = Math.max(a.length, b.length);
	let diff = a.length ^ b.length;
	for (let i = 0; i < maxLen; i++) {
		const byteA = a[i % (a.length || 1)] ?? 0;
		const byteB = b[i % (b.length || 1)] ?? 0;
		diff |= byteA ^ byteB;
	}
	return diff === 0 && a.length === b.length;
}

async function computeHmacSha256Base64(keyBytes: Uint8Array, message: string): Promise<string> {
	const subtle = globalThis.crypto?.subtle;
	if (!subtle) {
		throw new PosttuWebhookVerificationError(
			"INVALID_SIGNATURE",
			"Web Crypto API (crypto.subtle) is not available in this runtime.",
		);
	}

	const keyBuffer = keyBytes.buffer.slice(
		keyBytes.byteOffset,
		keyBytes.byteOffset + keyBytes.byteLength,
	) as ArrayBuffer;

	const cryptoKey = await subtle.importKey(
		"raw",
		keyBuffer,
		{ name: "HMAC", hash: "SHA-256" },
		false,
		["sign"],
	);

	const encoded = new TextEncoder().encode(message);
	const signatureBuffer = await subtle.sign("HMAC", cryptoKey, encoded);
	return encodeBase64(new Uint8Array(signatureBuffer));
}

/**
 * Computes a Svix `v1,<base64>` webhook signature header value using Web Crypto HMAC-SHA256.
 *
 * @param options - Message ID, Unix timestamp, raw payload, and `whsec_` signing secret.
 * @returns Formatted `v1,<signature>` string.
 */
export async function computeSvixSignature(
	options: ComputeSvixSignatureOptions,
): Promise<string> {
	const keyBytes = decodeSecretKey(options.secret);
	const payloadText = toUtf8String(options.payload);
	const signedContent = `${options.id}.${String(options.timestamp)}.${payloadText}`;
	const digestBase64 = await computeHmacSha256Base64(keyBytes, signedContent);
	return `v1,${digestBase64}`;
}

/**
 * Verifies an incoming Posttu webhook payload using Svix HMAC-SHA256 signatures
 * (`svix-id`, `svix-timestamp`, `svix-signature`) via Web Crypto API (`crypto.subtle`)
 * with constant-time signature comparison and replay timestamp tolerance.
 *
 * Compatible with Node 18+, Bun, Deno, Cloudflare Workers, Vercel Edge, and Next.js.
 *
 * @param options - Raw payload, request headers, signing secret (`whsec_...`), and optional timestamp tolerance.
 * @returns Parsed JSON webhook event payload.
 * @throws {PosttuWebhookVerificationError} If headers are missing, timestamp is outside tolerance, or signature does not match.
 */
export async function verifyWebhookSignature<TPayload = Record<string, unknown>>(
	options: VerifyWebhookSignatureOptions,
): Promise<TPayload> {
	const svixId =
		getHeaderValue(options.headers, "svix-id") ??
		getHeaderValue(options.headers, "webhook-id");
	const svixTimestamp =
		getHeaderValue(options.headers, "svix-timestamp") ??
		getHeaderValue(options.headers, "webhook-timestamp");
	const svixSignature =
		getHeaderValue(options.headers, "svix-signature") ??
		getHeaderValue(options.headers, "webhook-signature");

	if (!svixId || !svixTimestamp || !svixSignature) {
		throw new PosttuWebhookVerificationError(
			"MISSING_HEADERS",
			"Missing required Svix webhook headers (svix-id, svix-timestamp, svix-signature).",
		);
	}

	if (!/^\d+$/.test(svixTimestamp.trim())) {
		throw new PosttuWebhookVerificationError(
			"INVALID_TIMESTAMP",
			"Invalid svix-timestamp header: expected Unix timestamp in seconds.",
		);
	}

	const timestampSeconds = Number.parseInt(svixTimestamp.trim(), 10);
	const toleranceSeconds = options.toleranceSeconds ?? DEFAULT_TOLERANCE_SECONDS;

	if (toleranceSeconds > 0) {
		const nowSeconds = options.nowSeconds ?? Math.floor(Date.now() / 1000);
		if (Math.abs(nowSeconds - timestampSeconds) > toleranceSeconds) {
			throw new PosttuWebhookVerificationError(
				"EXPIRED_TIMESTAMP",
				`Webhook timestamp is outside the allowed tolerance window (${toleranceSeconds}s).`,
			);
		}
	}

	const keyBytes = decodeSecretKey(options.secret);
	const payloadText = toUtf8String(options.payload);
	const signedContent = `${svixId}.${svixTimestamp.trim()}.${payloadText}`;
	const expectedBase64 = await computeHmacSha256Base64(keyBytes, signedContent);
	const expectedBytes = new TextEncoder().encode(expectedBase64);

	const signatureParts = svixSignature.trim().split(/\s+/);
	const encoder = new TextEncoder();
	let matched = false;

	for (const part of signatureParts) {
		const commaIndex = part.indexOf(",");
		if (commaIndex === -1) continue;
		const version = part.slice(0, commaIndex);
		const candidate = part.slice(commaIndex + 1);
		if (version !== "v1" || !candidate) continue;

		const candidateBytes = encoder.encode(candidate);
		if (timingSafeEqualBytes(expectedBytes, candidateBytes)) {
			matched = true;
		}
	}

	if (!matched) {
		throw new PosttuWebhookVerificationError(
			"INVALID_SIGNATURE",
			"Webhook signature verification failed: no matching v1 signature found.",
		);
	}

	try {
		return JSON.parse(payloadText) as TPayload;
	} catch {
		throw new PosttuWebhookVerificationError(
			"INVALID_PAYLOAD",
			"Verified webhook payload is not valid JSON.",
		);
	}
}
