export {
	Posttu,
	createPosttuClient,
	type PosttuClientOptions,
	type PublishWaitResult,
	type WaitForPublishOptions,
	type PublishingPostsNamespace,
	type PosttuRequestInput,
} from "./client";
export { isPosttuRead } from "./retry";
export {
	readPosttuSuccess,
	readPosttuReceipt,
	type PosttuReceipt,
	PosttuApiError,
	PosttuWebhookVerificationError,
	type PosttuApiErrorInit,
	type WebhookVerificationErrorCode,
} from "./errors";
export {
	verifyWebhookSignature,
	computeSvixSignature,
	type VerifyWebhookSignatureOptions,
	type ComputeSvixSignatureOptions,
	type WebhookHeadersInput,
} from "./webhooks";
export type {
	PosttuNamespaces,
	PosttuRequestOptions,
	PostsNamespace,
	CalendarNamespace,
	MediaNamespace,
	TagsNamespace,
	InboxNamespace,
	BroadcastsNamespace,
	ListeningNamespace,
	AutomationsNamespace,
	ClipperNamespace,
	ClipperWriteOptions,
	WebhooksNamespace,
	WorkflowsNamespace,
	ProfileNamespace,
	OnlyfansNamespace,
	FanslyNamespace,
	FanvueNamespace,
	TwitterNamespace,
	InstagramNamespace,
	LinkedinNamespace,
	TiktokNamespace,
	YoutubeNamespace,
	ThreadsNamespace,
	BlueskyNamespace,
	FacebookNamespace,
	PinterestNamespace,
	RedditNamespace,
	SnapchatNamespace,
	MastodonNamespace,
	GoogleBusinessNamespace,
	RedgifsNamespace,
	ScrapeNamespace,
} from "./generated/namespaces";
export type * from "./generated/openapi";

/** Kept for callers that imported the named input before it became an OpenAPI query parameter. */
export type OnlyfansGetSubscribersCountInput =
	import("./generated/openapi").PosttuPaths["GET /api/v1/onlyfans/subscribers/count"]["query"];

export type * from "./legacy";
