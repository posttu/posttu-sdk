import { describe, expect, it } from "vitest";
import {
	PosttuWebhookVerificationError,
	computeSvixSignature,
	verifyWebhookSignature,
} from "../src/index";

// Valid base64 secret ("posttu_webhook_test_secret_key_32")
const TEST_SECRET = "whsec_cG9zdHR1X3dlYmhvb2tfdGVzdF9zZWNyZXRfa2V5XzMy";
const WRONG_SECRET = "whsec_d3Jvbmdfc2VjcmV0X2tleV8xMjM0NTY3ODkwMTIzNDU2";

describe("verifyWebhookSignature (Svix HMAC-SHA256 via Web Crypto)", () => {
	const fixedNow = 1_760_000_000;
	const sampleEvent = {
		type: "post.published",
		id: "evt_123",
		data: { postId: "post_abc", channelId: "ch_xyz" },
	};
	const rawPayload = JSON.stringify(sampleEvent);

	it("verifies a valid Svix signature with plain object headers", async () => {
		const id = "msg_01JXYZ123456";
		const timestamp = String(fixedNow - 10);
		const signature = await computeSvixSignature({
			id,
			timestamp,
			payload: rawPayload,
			secret: TEST_SECRET,
		});

		const verified = await verifyWebhookSignature<typeof sampleEvent>({
			payload: rawPayload,
			headers: {
				"svix-id": id,
				"svix-timestamp": timestamp,
				"svix-signature": signature,
			},
			secret: TEST_SECRET,
			nowSeconds: fixedNow,
		});

		expect(verified).toEqual(sampleEvent);
	});

	it("verifies when headers are a Web Headers instance and payload is Uint8Array", async () => {
		const id = "msg_web_headers";
		const timestamp = String(fixedNow);
		const bytes = new TextEncoder().encode(rawPayload);
		const signature = await computeSvixSignature({
			id,
			timestamp,
			payload: bytes,
			secret: TEST_SECRET,
		});

		const headers = new Headers({
			"Svix-Id": id,
			"Svix-Timestamp": timestamp,
			"Svix-Signature": signature,
		});

		const verified = await verifyWebhookSignature({
			payload: bytes,
			headers,
			secret: TEST_SECRET,
			nowSeconds: fixedNow,
		});

		expect(verified).toEqual(sampleEvent);
	});

	it("supports key rotation with multiple space-separated v1 signatures", async () => {
		const id = "msg_rotated";
		const timestamp = String(fixedNow);
		const oldSig = await computeSvixSignature({
			id,
			timestamp,
			payload: rawPayload,
			secret: WRONG_SECRET,
		});
		const validSig = await computeSvixSignature({
			id,
			timestamp,
			payload: rawPayload,
			secret: TEST_SECRET,
		});

		const verified = await verifyWebhookSignature({
			payload: rawPayload,
			headers: {
				"svix-id": id,
				"svix-timestamp": timestamp,
				"svix-signature": `${oldSig} ${validSig}`,
			},
			secret: TEST_SECRET,
			nowSeconds: fixedNow,
		});

		expect(verified).toEqual(sampleEvent);
	});

	it("rejects tampered payloads with INVALID_SIGNATURE", async () => {
		const id = "msg_tampered";
		const timestamp = String(fixedNow);
		const signature = await computeSvixSignature({
			id,
			timestamp,
			payload: rawPayload,
			secret: TEST_SECRET,
		});

		const tamperedPayload = JSON.stringify({ ...sampleEvent, id: "evt_hacked" });

		await expect(
			verifyWebhookSignature({
				payload: tamperedPayload,
				headers: {
					"svix-id": id,
					"svix-timestamp": timestamp,
					"svix-signature": signature,
				},
				secret: TEST_SECRET,
				nowSeconds: fixedNow,
			}),
		).rejects.toMatchObject({
			name: "PosttuWebhookVerificationError",
			code: "INVALID_SIGNATURE",
		});
	});

	it("rejects wrong signing secret with INVALID_SIGNATURE", async () => {
		const id = "msg_wrong_secret";
		const timestamp = String(fixedNow);
		const signature = await computeSvixSignature({
			id,
			timestamp,
			payload: rawPayload,
			secret: WRONG_SECRET,
		});

		await expect(
			verifyWebhookSignature({
				payload: rawPayload,
				headers: {
					"svix-id": id,
					"svix-timestamp": timestamp,
					"svix-signature": signature,
				},
				secret: TEST_SECRET,
				nowSeconds: fixedNow,
			}),
		).rejects.toBeInstanceOf(PosttuWebhookVerificationError);
	});

	it("rejects expired timestamps outside toleranceSeconds", async () => {
		const id = "msg_expired";
		const expiredTimestamp = String(fixedNow - 301);
		const signature = await computeSvixSignature({
			id,
			timestamp: expiredTimestamp,
			payload: rawPayload,
			secret: TEST_SECRET,
		});

		await expect(
			verifyWebhookSignature({
				payload: rawPayload,
				headers: {
					"svix-id": id,
					"svix-timestamp": expiredTimestamp,
					"svix-signature": signature,
				},
				secret: TEST_SECRET,
				toleranceSeconds: 300,
				nowSeconds: fixedNow,
			}),
		).rejects.toMatchObject({
			name: "PosttuWebhookVerificationError",
			code: "EXPIRED_TIMESTAMP",
		});
	});

	it("rejects future timestamps outside toleranceSeconds", async () => {
		const id = "msg_future";
		const futureTimestamp = String(fixedNow + 600);
		const signature = await computeSvixSignature({
			id,
			timestamp: futureTimestamp,
			payload: rawPayload,
			secret: TEST_SECRET,
		});

		await expect(
			verifyWebhookSignature({
				payload: rawPayload,
				headers: {
					"svix-id": id,
					"svix-timestamp": futureTimestamp,
					"svix-signature": signature,
				},
				secret: TEST_SECRET,
				toleranceSeconds: 300,
				nowSeconds: fixedNow,
			}),
		).rejects.toMatchObject({
			name: "PosttuWebhookVerificationError",
			code: "EXPIRED_TIMESTAMP",
		});
	});

	it("rejects missing required Svix headers", async () => {
		await expect(
			verifyWebhookSignature({
				payload: rawPayload,
				headers: { "svix-id": "msg_only_id" },
				secret: TEST_SECRET,
				nowSeconds: fixedNow,
			}),
		).rejects.toMatchObject({
			name: "PosttuWebhookVerificationError",
			code: "MISSING_HEADERS",
		});
	});
});
