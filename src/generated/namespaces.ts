/* eslint-disable */
// Auto-generated typed domain namespaces for the Posttu SDK.
// Run `npm run generate` to regenerate.

import type { PosttuHttpMethod, PosttuPaths } from "./openapi";

import type { PosttuReceipt } from "../errors";

export const platformWriteFields: Readonly<Record<string, readonly string[]>> = {
	"/api/v1/mastodon/account/update": ["data"],
	"/api/v1/mastodon/users/follow": ["data"],
	"/api/v1/mastodon/users/unfollow": ["data"],
	"/api/v1/mastodon/users/block": ["data"],
	"/api/v1/mastodon/users/unblock": ["data"],
	"/api/v1/mastodon/users/mute": ["data"],
	"/api/v1/mastodon/users/unmute": ["data"],
	"/api/v1/mastodon/posts/delete": ["data"],
	"/api/v1/mastodon/posts/update": ["data"],
	"/api/v1/mastodon/posts/like": ["data"],
	"/api/v1/mastodon/posts/unlike": ["data"],
	"/api/v1/mastodon/posts/reblog": ["data"],
	"/api/v1/mastodon/posts/unreblog": ["data"],
	"/api/v1/mastodon/posts/pin": ["data"],
	"/api/v1/mastodon/posts/unpin": ["data"],
	"/api/v1/mastodon/posts/bookmark": ["data"],
	"/api/v1/mastodon/posts/unbookmark": ["data"],
	"/api/v1/mastodon/posts/mute": ["data"],
	"/api/v1/mastodon/posts/unmute": ["data"],
	"/api/v1/mastodon/polls/vote": ["data"],
	"/api/v1/mastodon/posts/comments/create": ["data"],
	"/api/v1/mastodon/posts/comments/delete": ["data"],
	"/api/v1/mastodon/conversations/read": ["data"],
	"/api/v1/mastodon/conversations/delete": ["data"],
	"/api/v1/mastodon/conversations/message/send": ["data"],
	"/api/v1/mastodon/media/update": ["data"],
	"/api/v1/linkedin/posts/delete": ["data"],
	"/api/v1/linkedin/posts/update": ["data"],
	"/api/v1/linkedin/posts/reshare": ["data"],
	"/api/v1/linkedin/posts/comments/create": ["data"],
	"/api/v1/linkedin/posts/comments/delete": ["data"],
	"/api/v1/linkedin/posts/comments/update": ["data"],
	"/api/v1/linkedin/organizations/role/request": ["data"],
	"/api/v1/instagram/conversations/message/send": ["data"],
	"/api/v1/instagram/posts/comments/create": ["data"],
	"/api/v1/instagram/posts/comments/delete": ["data"],
	"/api/v1/instagram/posts/comments/hide": ["data"],
	"/api/v1/bluesky/users/block": ["data"],
	"/api/v1/bluesky/users/unblock": ["data"],
	"/api/v1/bluesky/users/mute": ["data"],
	"/api/v1/bluesky/users/unmute": ["data"],
	"/api/v1/bluesky/conversations/message/send": ["data"],
	"/api/v1/bluesky/posts/delete": ["data"],
	"/api/v1/bluesky/posts/like": ["data"],
	"/api/v1/bluesky/posts/repost": ["data"],
	"/api/v1/bluesky/posts/global/like": ["data"],
	"/api/v1/bluesky/posts/comments/create": ["data"],
	"/api/v1/bluesky/posts/comments/delete": ["data"],
	"/api/v1/bluesky/posts/comments/hide": ["data"],
	"/api/v1/bluesky/posts/comments/report": ["data"],
	"/api/v1/facebook/conversations/message/send": ["data"],
	"/api/v1/facebook/conversations/message/send/media": ["data"],
	"/api/v1/facebook/conversations/message/send/images": ["data"],
	"/api/v1/facebook/posts/delete": ["data"],
	"/api/v1/facebook/posts/comments/create": ["data"],
	"/api/v1/facebook/posts/comments/delete": ["data"],
	"/api/v1/facebook/posts/comments/hide": ["data"],
	"/api/v1/fanvue/fans/block": ["data"],
	"/api/v1/fanvue/fans/unblock": ["data"],
	"/api/v1/fanvue/fans/mute": ["data"],
	"/api/v1/fanvue/fans/unmute": ["data"],
	"/api/v1/fanvue/subscriptions/price": ["data"],
	"/api/v1/fanvue/posts/create": ["data"],
	"/api/v1/fanvue/posts/comments/create": ["data"],
	"/api/v1/fanvue/posts/comments/delete": ["data"],
	"/api/v1/fanvue/posts/delete": ["data"],
	"/api/v1/fanvue/posts/update": ["data"],
	"/api/v1/fanvue/posts/pin": ["data"],
	"/api/v1/fanvue/posts/unpin": ["data"],
	"/api/v1/fanvue/posts/repost": ["data"],
	"/api/v1/fanvue/conversations/message/send": ["data"],
	"/api/v1/fanvue/conversations/read": ["data"],
	"/api/v1/fanvue/conversations/unread": ["data"],
	"/api/v1/fanvue/conversations/create": ["data"],
	"/api/v1/fanvue/conversations/message/delete": ["data"],
	"/api/v1/fanvue/conversations/typing": ["data"],
	"/api/v1/fanvue/broadcasts/update": ["data"],
	"/api/v1/fanvue/broadcasts/delete": ["data"],
	"/api/v1/fanvue/templates/create": ["data"],
	"/api/v1/fanvue/templates/delete": ["data"],
	"/api/v1/fanvue/automations/upsert": ["data"],
	"/api/v1/fanvue/automations/delete": ["data"],
	"/api/v1/fanvue/lists/create": ["data"],
	"/api/v1/fanvue/lists/update": ["data"],
	"/api/v1/fanvue/lists/delete": ["data"],
	"/api/v1/fanvue/lists/members/add": ["data"],
	"/api/v1/fanvue/lists/members/remove": ["data"],
	"/api/v1/fanvue/media/delete": ["data"],
	"/api/v1/fanvue/media/update": ["data"],
	"/api/v1/fanvue/media/grant": ["data"],
	"/api/v1/fanvue/media/upload-sessions/create": ["data"],
	"/api/v1/fanvue/media/upload-sessions/complete": ["data"],
	"/api/v1/fanvue/media/links/create": ["data"],
	"/api/v1/fanvue/media/links/delete": ["data"],
	"/api/v1/fanvue/vault/folders/create": ["data"],
	"/api/v1/fanvue/vault/folders/rename": ["data"],
	"/api/v1/fanvue/vault/folders/delete": ["data"],
	"/api/v1/fanvue/vault/folders/media/attach": ["data"],
	"/api/v1/fanvue/vault/folders/media/detach": ["data"],
	"/api/v1/fanvue/vault/folders/media/update": ["data"],
	"/api/v1/fanvue/collections/create": ["data"],
	"/api/v1/fanvue/collections/rename": ["data"],
	"/api/v1/fanvue/collections/delete": ["data"],
	"/api/v1/fansly/tip-goals/create": ["data"],
	"/api/v1/fansly/fans/block": ["data"],
	"/api/v1/fansly/fans/unblock": ["data"],
	"/api/v1/fansly/fans/mute": ["data"],
	"/api/v1/fansly/fans/unmute": ["data"],
	"/api/v1/fansly/fans/vip": ["data"],
	"/api/v1/fansly/fans/unvip": ["data"],
	"/api/v1/fansly/fans/report": ["data"],
	"/api/v1/fansly/posts/delete": ["data"],
	"/api/v1/fansly/posts/comments/create": ["data"],
	"/api/v1/fansly/posts/comments/delete": ["data"],
	"/api/v1/fansly/posts/edit": ["data"],
	"/api/v1/fansly/posts/reply/create": ["data"],
	"/api/v1/fansly/posts/schedule": ["data"],
	"/api/v1/fansly/posts/scheduled/cancel": ["data"],
	"/api/v1/fansly/posts/like": ["data"],
	"/api/v1/fansly/posts/unlike": ["data"],
	"/api/v1/fansly/media/permissions/update": ["data"],
	"/api/v1/fansly/media/delete": ["data"],
	"/api/v1/fansly/vault/folders/create": ["data"],
	"/api/v1/fansly/walls/create": ["data"],
	"/api/v1/fansly/walls/order": ["data"],
	"/api/v1/fansly/walls/delete": ["data"],
	"/api/v1/fansly/walls/posts/add": ["data"],
	"/api/v1/fansly/walls/posts/remove": ["data"],
	"/api/v1/fansly/conversations/messages/ack": ["data"],
	"/api/v1/fansly/conversations/typing": ["data"],
	"/api/v1/fansly/conversations/message/send": ["data"],
	"/api/v1/fansly/conversations/message/delete": ["data"],
	"/api/v1/fansly/conversations/message/like": ["data"],
	"/api/v1/fansly/conversations/message/unlike": ["data"],
	"/api/v1/fansly/conversations/typing/announce": ["data"],
	"/api/v1/fansly/broadcasts/update": ["data"],
	"/api/v1/fansly/broadcasts/cancel": ["data"],
	"/api/v1/fansly/subscribers/update": ["data"],
	"/api/v1/fansly/fans/notes/create": ["data"],
	"/api/v1/fansly/fans/notes/delete": ["data"],
	"/api/v1/fansly/subscriptions/tiers/create": ["data"],
	"/api/v1/fansly/subscriptions/tiers/edit": ["data"],
	"/api/v1/fansly/subscriptions/tiers/delete": ["data"],
	"/api/v1/fansly/lists/create": ["data"],
	"/api/v1/onlyfans/posts/update": ["id"],
	"/api/v1/onlyfans/posts/delete": [],
	"/api/v1/onlyfans/conversations/message/send": ["status","data"],
	"/api/v1/onlyfans/lists/members/add": [],
	"/api/v1/onlyfans/lists/members/remove": [],
	"/api/v1/onlyfans/fans/update": ["id"],
	"/api/v1/twitter/conversations/message/send": ["data"],
	"/api/v1/twitter/posts/delete": ["data"],
	"/api/v1/twitter/posts/comments/create": ["data"],
	"/api/v1/twitter/posts/comments/delete": ["data"],
	"/api/v1/twitter/posts/like": ["data"],
	"/api/v1/twitter/posts/unlike": ["data"],
	"/api/v1/twitter/posts/repost": ["data"],
	"/api/v1/twitter/posts/unrepost": ["data"],
	"/api/v1/tiktok/posts/delete": [],
	"/api/v1/tiktok/posts/comments/create": ["data"],
	"/api/v1/tiktok/posts/comments/delete": [],
	"/api/v1/threads/posts/delete": ["data"],
	"/api/v1/threads/posts/create/poll": ["data"],
	"/api/v1/threads/posts/repost": ["data"],
	"/api/v1/threads/posts/unrepost": ["data"],
	"/api/v1/threads/posts/quote": ["data"],
	"/api/v1/threads/posts/create/quote": ["data"],
	"/api/v1/threads/posts/comments/create": ["data"],
	"/api/v1/threads/posts/comments/hide": ["data"],
	"/api/v1/youtube/posts/delete": ["data"],
	"/api/v1/youtube/posts/comments/create": ["data"],
	"/api/v1/youtube/posts/comments/delete": ["data"],
	"/api/v1/youtube/media/upload": ["data"],
	"/api/v1/pinterest/boards/create": ["data"],
	"/api/v1/pinterest/boards/update": ["data"],
	"/api/v1/pinterest/boards/delete": ["data"],
	"/api/v1/pinterest/boards/sections/create": ["data"],
	"/api/v1/pinterest/boards/sections/update": ["data"],
	"/api/v1/pinterest/boards/sections/delete": ["data"],
	"/api/v1/pinterest/posts/delete": ["data"],
	"/api/v1/pinterest/posts/update": ["data"],
	"/api/v1/pinterest/posts/save": ["data"],
	"/api/v1/pinterest/media/register": ["data"],
	"/api/v1/reddit/posts/delete": ["data"],
	"/api/v1/reddit/posts/sticky": ["data"],
	"/api/v1/reddit/posts/update": ["data"],
	"/api/v1/reddit/posts/vote": ["data"],
	"/api/v1/reddit/posts/comments/create": ["data"],
	"/api/v1/reddit/posts/comments/delete": ["data"],
	"/api/v1/reddit/posts/comments/update": ["data"],
	"/api/v1/reddit/posts/comments/vote": ["data"],
	"/api/v1/reddit/posts/comments/reply": ["data"],
	"/api/v1/redgifs/posts/aliases/create": ["data","status"],
	"/api/v1/redgifs/posts/aliases/delete": ["data","status"],
	"/api/v1/redgifs/posts/hide": ["data","status"],
	"/api/v1/redgifs/posts/update": ["data","status"],
	"/api/v1/redgifs/posts/delete": ["data","status"],
	"/api/v1/google-business/notifications/subscribe": ["data"],
	"/api/v1/google-business/posts/delete": ["data"],
	"/api/v1/google-business/posts/comments/create": ["data"],
	"/api/v1/google-business/posts/comments/delete": ["data"],
};

const clipperFields = {
	ClipperCapabilitiesResult: ["profile","actions","styles","modes","aspects","layouts","limits"],
	ClipperListSourcesResult: ["items","nextCursor"],
	ClipperListProjectsResult: ["items","nextCursor"],
	ClipperGetOperationResult: ["operationId","action","status","projectId","inputRevision","revision","jobVersion","cutId","mediaId","targetOperationId","changes","correctionCount","needsRecovery","createdAt","updatedAt","pollAfterSeconds","reviewPath"],
	ClipperGetProjectResult: ["projectId","mediaId","title","duration","status","stage","revision","jobVersion","operationId","needsRecovery","reviewPath","cuts","renders","rendersTruncated"],
	ClipperReadExcerptResult: ["projectId","revision","cutId","timeline","words","warnings","question","nextCursor"],
	ClipperListPresetsResult: ["items","nextCursor"],
	ClipperPreviewDeletionResult: ["projectId","revision","jobVersion","preview","expiresAt","removes","retains"],
	ClipperExportTranscriptResult: ["projectId","revision","format","exportId","cutId","translation","timeline","representation","filename","expiresAt","bytes"],
	ClipperReadExportResult: ["exportId","offsetBytes","text","nextCursor"],
	ClipperEstimateResult: ["estimateId","action","mediaId","projectId","revision","jobVersion","cutId","operationId","duration","speechCredits","reuseStatus","analysisEstimate","frameSamples","maxCredits","canEnforceCap","status","approvalId","expiresAt","reviewPath"],
	ClipperPrepareVariantsResult: ["projectId","revision","jobVersion","newCount","fingerprint","items"],
	ClipperListDraftChannelsResult: ["projectId","revision","items","nextCursor"],
	ClipperPrepareDraftsResult: ["projectId","revision","jobVersion","items","quotas","ready","fingerprint"],
	ClipperGetPerformanceResult: ["projectId","revision","ageDays","metricId","metricLabels","channels","channelId","channelCoverage","summary","limitedPosts","comparisonPostLimit","page","pageCount","items","caveats"],
	ClipperSearchMomentsResult: ["moments","searchLimit","reviewRequired"],
	ClipperGetTranslationResult: ["projectId","revision","cutId","jobVersion","language","status","enabled","totalLines","firstLine","nextLine","fingerprint","lines"],
	ClipperGetVisualMatchesResult: ["projectId","revision","jobVersion","items"],
	ClipperListEpisodesResult: ["show","truncated","episodes"],
	ClipperResolvePostResult: ["mediaId","duration"],
	ClipperPrepareStoryResult: ["sourceProjectId","revision","title","aspect","jobVersion","duration","passages","fingerprint"],
	ClipperReadSourceMapResult: ["projectId","revision","jobVersion","kind","sourceProjectId","sourceRevision","markers","spans","offset","nextOffset"],
	ClipperListRulesResult: ["items","nextCursor","channels","nextChannelCursor"],
	ClipperSaveRuleResult: ["ruleId","name","channelIds","thresholdSeconds","comparison","perRunCredits","monthlyCredits","mode","status","version","reviewPath"],
	ClipperPreviewRuleResult: ["fingerprint","channelIds","thresholdSeconds","comparison","perRunCredits","monthlyCredits","mode","decisions","transcriptionCredits","analysisExtra","exceedsPublicationLimit"],
	ClipperListWebhooksResult: ["items"],
	ClipperSubscribeWebhookResult: ["subscriptionId","origin","events","status","createdAt","updatedAt"],
};

export const clipperSchemas = {
	ClipperGetOperationResult: {"type":"object","properties":{"operationId":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},"action":{"type":"string","enum":["create_clipper_story","import_clipper_source","cancel_clipper_import","edit_clipper_project","apply_clipper_variants","create_clipper_drafts","render_clipper_cut","cancel_clipper_job","delete_clipper_project","start_clipper","suggest_clipper_cuts","reframe_clipper_cut","translate_clipper_captions","search_clipper_video","update_clipper_translation","retry_clipper_job"]},"status":{"type":"string","enum":["queued","processing","ready","failed","skipped","canceled","rendering","deleted"]},"projectId":{"anyOf":[{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},{"type":"null"}]},"sourceProjectId":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},"inputRevision":{"anyOf":[{"type":"integer","minimum":0,"maximum":2147483647},{"type":"null"}]},"revision":{"anyOf":[{"type":"integer","minimum":0,"maximum":2147483647},{"type":"null"}]},"jobVersion":{"anyOf":[{"type":"integer","minimum":0,"maximum":9007199254740991},{"type":"null"}]},"cutId":{"anyOf":[{"type":"string","minLength":1,"maxLength":100,"pattern":"\\S"},{"type":"null"}]},"mediaId":{"anyOf":[{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},{"type":"null"}]},"targetOperationId":{"anyOf":[{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},{"type":"null"}]},"changes":{"maxItems":12,"type":"array","items":{"type":"object","properties":{"cutId":{"type":"string","minLength":1,"maxLength":100,"pattern":"\\S"},"before":{"type":"object","properties":{"start":{"type":"number","minimum":0},"end":{"type":"number","exclusiveMinimum":0},"status":{"type":"string","enum":["suggested","kept","rejected"]}},"required":["start","end","status"]},"after":{"type":"object","properties":{"start":{"type":"number","minimum":0},"end":{"type":"number","exclusiveMinimum":0},"status":{"type":"string","enum":["suggested","kept","rejected"]}},"required":["start","end","status"]},"omittedWords":{"type":"integer","minimum":0,"maximum":9007199254740991},"render":{"type":"object","properties":{"aspect":{"type":"string","enum":["9:16","16:9","1:1","4:5"]},"reused":{"type":"boolean"}},"required":["aspect","reused"]}},"required":["cutId"]}},"drafts":{"minItems":1,"maxItems":12,"type":"array","items":{"type":"object","properties":{"cutId":{"type":"string","minLength":1,"maxLength":100,"pattern":"\\S"},"channelId":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},"postId":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},"mediaId":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},"status":{"type":"string","const":"draft"}},"required":["cutId","channelId","postId","mediaId","status"]}},"correctionCount":{"type":"integer","minimum":0,"maximum":9007199254740991},"billing":{"type":"object","properties":{"estimateId":{"type":"string","format":"uuid","pattern":"^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$"},"maxCredits":{"type":"number","minimum":0,"maximum":10000},"chargedCredits":{"type":"number","minimum":0,"maximum":10000},"status":{"type":"string","enum":["reserved","settling","settled","released","review"]}},"required":["estimateId","maxCredits","chargedCredits","status"]},"needsRecovery":{"type":"boolean"},"createdAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"updatedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"pollAfterSeconds":{"anyOf":[{"type":"integer","exclusiveMinimum":0,"maximum":9007199254740991},{"type":"null"}]},"resumeWithSameKey":{"type":"boolean","const":true},"reviewPath":{"anyOf":[{"anyOf":[{"type":"string","maxLength":180,"pattern":"^\\/dashboard\\/clipper\\?project=[\\w-]+$"},{"type":"string","const":"/dashboard/clipper?agents=activity"}]},{"type":"null"}]}},"required":["operationId","action","status","projectId","inputRevision","revision","jobVersion","cutId","mediaId","targetOperationId","changes","correctionCount","needsRecovery","createdAt","updatedAt","pollAfterSeconds","reviewPath"]},
	ClipperEstimateResult: {"type":"object","properties":{"estimateId":{"type":"string","format":"uuid","pattern":"^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$"},"action":{"type":"string","enum":["start","suggest","reframe","retry","translate","visual"]},"mediaId":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},"projectId":{"anyOf":[{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},{"type":"null"}]},"revision":{"anyOf":[{"type":"integer","minimum":0,"maximum":2147483647},{"type":"null"}]},"jobVersion":{"anyOf":[{"type":"integer","minimum":0,"maximum":9007199254740991},{"type":"null"}]},"cutId":{"anyOf":[{"type":"string","minLength":1,"maxLength":100,"pattern":"\\S"},{"type":"null"}]},"operationId":{"anyOf":[{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"},{"type":"null"}]},"duration":{"type":"number","exclusiveMinimum":0,"maximum":7201},"speechCredits":{"type":"number","minimum":0,"maximum":10000},"reuseStatus":{"type":"string","enum":["cached","required","not_needed"]},"analysisEstimate":{"type":"number","minimum":0,"maximum":10000},"frameSamples":{"type":"integer","minimum":0,"maximum":9007199254740991},"maxCredits":{"type":"number","minimum":0,"maximum":10000},"canEnforceCap":{"type":"boolean","const":true},"status":{"type":"string","enum":["quoted","pending","approved","declined","consumed","expired"]},"approvalId":{"anyOf":[{"type":"string","format":"uuid","pattern":"^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$"},{"type":"null"}]},"expiresAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"reviewPath":{"anyOf":[{"type":"string","pattern":"^\\/dashboard\\/clipper\\?agents=requests&estimate=[\\da-fA-F-]{36}$"},{"type":"null"}]}},"required":["estimateId","action","mediaId","projectId","revision","jobVersion","cutId","operationId","duration","speechCredits","reuseStatus","analysisEstimate","frameSamples","maxCredits","canEnforceCap","status","approvalId","expiresAt","reviewPath"]},
	ClipperSaveRuleResult: {"type":"object","properties":{"ruleId":{"type":"string","format":"uuid","pattern":"^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$"},"name":{"anyOf":[{"type":"string","minLength":1,"maxLength":100},{"type":"null"}]},"channelIds":{"minItems":1,"maxItems":12,"type":"array","items":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[\\w-]+$"}},"thresholdSeconds":{"type":"integer","minimum":0,"maximum":7200},"comparison":{"type":"string","enum":["over","at_least"]},"perRunCredits":{"type":"number","minimum":0.01,"maximum":10000},"monthlyCredits":{"type":"number","minimum":0.01,"maximum":1000000},"mode":{"type":"string","enum":["clips","transcript","both"]},"status":{"type":"string","enum":["paused","active"]},"version":{"type":"integer","minimum":0,"maximum":9007199254740991},"reviewPath":{"type":"string","pattern":"^\\/dashboard\\/workflows\\/[a-f0-9-]{36}$"}},"required":["ruleId","name","channelIds","thresholdSeconds","comparison","perRunCredits","monthlyCredits","mode","status","version","reviewPath"]},
	ClipperSubscribeWebhookResult: {"type":"object","properties":{"subscriptionId":{"type":"string","format":"uuid","pattern":"^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$"},"origin":{"type":"string","maxLength":2048,"format":"uri"},"events":{"minItems":1,"maxItems":5,"type":"array","items":{"type":"string","enum":["clipper.project.ready","clipper.render.ready","clipper.job.failed","clipper.job.skipped","clipper.job.canceled"]}},"status":{"type":"string","enum":["pending","enabled","paused","removed"]},"createdAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"updatedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"}},"required":["subscriptionId","origin","events","status","createdAt","updatedAt"]},
};
export type ClipperPolicy = { action: string; effect: "read" | "write" | "paid"; required: readonly string[]; receipt?: keyof typeof clipperSchemas };
export const clipperPolicies: Readonly<Record<string, ClipperPolicy>> = {
	"GET /api/v1/clipper/capabilities": { action: "clipper_capabilities", effect: "read", required: clipperFields.ClipperCapabilitiesResult },
	"GET /api/v1/clipper/sources": { action: "list_clipper_sources", effect: "read", required: clipperFields.ClipperListSourcesResult },
	"GET /api/v1/clipper/projects": { action: "list_clipper_projects", effect: "read", required: clipperFields.ClipperListProjectsResult },
	"POST /api/v1/clipper/projects": { action: "start_clipper", effect: "paid", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"GET /api/v1/clipper/projects/{projectId}": { action: "get_clipper_project", effect: "read", required: clipperFields.ClipperGetProjectResult },
	"DELETE /api/v1/clipper/projects/{projectId}": { action: "delete_clipper_project", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/excerpts": { action: "read_clipper_excerpt", effect: "read", required: clipperFields.ClipperReadExcerptResult },
	"GET /api/v1/clipper/presets": { action: "list_clipper_presets", effect: "read", required: clipperFields.ClipperListPresetsResult },
	"GET /api/v1/clipper/operations/{operationId}": { action: "get_clipper_operation", effect: "read", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/operations/lookup": { action: "find_clipper_operation", effect: "read", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/edits": { action: "edit_clipper_project", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/renders": { action: "render_clipper_cut", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/cancel": { action: "cancel_clipper_job", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/deletion-preview": { action: "preview_clipper_deletion", effect: "read", required: clipperFields.ClipperPreviewDeletionResult },
	"POST /api/v1/clipper/projects/{projectId}/exports": { action: "export_clipper_transcript", effect: "read", required: clipperFields.ClipperExportTranscriptResult },
	"GET /api/v1/clipper/exports/{exportId}": { action: "read_clipper_export", effect: "read", required: clipperFields.ClipperReadExportResult },
	"POST /api/v1/clipper/estimates": { action: "estimate_clipper", effect: "write", required: clipperFields.ClipperEstimateResult, receipt: "ClipperEstimateResult" },
	"GET /api/v1/clipper/estimates/{estimateId}": { action: "get_clipper_estimate", effect: "read", required: clipperFields.ClipperEstimateResult, receipt: "ClipperEstimateResult" },
	"POST /api/v1/clipper/projects/{projectId}/suggestions": { action: "suggest_clipper_cuts", effect: "paid", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/reframes": { action: "reframe_clipper_cut", effect: "paid", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/translations": { action: "translate_clipper_captions", effect: "paid", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/visual-search": { action: "search_clipper_video", effect: "paid", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/retry": { action: "retry_clipper_job", effect: "paid", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/projects/{projectId}/variants": { action: "prepare_clipper_variants", effect: "read", required: clipperFields.ClipperPrepareVariantsResult },
	"POST /api/v1/clipper/projects/{projectId}/variants/apply": { action: "apply_clipper_variants", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"GET /api/v1/clipper/projects/{projectId}/draft-channels": { action: "list_clipper_draft_channels", effect: "read", required: clipperFields.ClipperListDraftChannelsResult },
	"POST /api/v1/clipper/projects/{projectId}/drafts/preview": { action: "prepare_clipper_drafts", effect: "read", required: clipperFields.ClipperPrepareDraftsResult },
	"POST /api/v1/clipper/projects/{projectId}/drafts": { action: "create_clipper_drafts", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"GET /api/v1/clipper/projects/{projectId}/performance": { action: "get_clipper_performance", effect: "read", required: clipperFields.ClipperGetPerformanceResult },
	"POST /api/v1/clipper/search": { action: "search_clipper_moments", effect: "read", required: clipperFields.ClipperSearchMomentsResult },
	"POST /api/v1/clipper/projects/{projectId}/translations/read": { action: "get_clipper_translation", effect: "read", required: clipperFields.ClipperGetTranslationResult },
	"POST /api/v1/clipper/projects/{projectId}/translations/review": { action: "update_clipper_translation", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"GET /api/v1/clipper/projects/{projectId}/visual-matches": { action: "get_clipper_visual_matches", effect: "read", required: clipperFields.ClipperGetVisualMatchesResult },
	"POST /api/v1/clipper/podcasts": { action: "list_clipper_episodes", effect: "read", required: clipperFields.ClipperListEpisodesResult },
	"POST /api/v1/clipper/sources/post": { action: "resolve_clipper_post", effect: "read", required: clipperFields.ClipperResolvePostResult },
	"POST /api/v1/clipper/imports": { action: "import_clipper_source", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/imports/{operationId}/cancel": { action: "cancel_clipper_import", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"POST /api/v1/clipper/stories/preview": { action: "prepare_clipper_story", effect: "read", required: clipperFields.ClipperPrepareStoryResult },
	"POST /api/v1/clipper/stories": { action: "create_clipper_story", effect: "write", required: clipperFields.ClipperGetOperationResult, receipt: "ClipperGetOperationResult" },
	"GET /api/v1/clipper/projects/{projectId}/source-map": { action: "read_clipper_source_map", effect: "read", required: clipperFields.ClipperReadSourceMapResult },
	"GET /api/v1/clipper/rules": { action: "list_clipper_rules", effect: "read", required: clipperFields.ClipperListRulesResult },
	"POST /api/v1/clipper/rules": { action: "save_clipper_rule", effect: "write", required: clipperFields.ClipperSaveRuleResult, receipt: "ClipperSaveRuleResult" },
	"POST /api/v1/clipper/rules/preview": { action: "preview_clipper_rule", effect: "read", required: clipperFields.ClipperPreviewRuleResult },
	"POST /api/v1/clipper/rules/{ruleId}/pause": { action: "pause_clipper_rule", effect: "write", required: clipperFields.ClipperSaveRuleResult, receipt: "ClipperSaveRuleResult" },
	"GET /api/v1/clipper/webhooks": { action: "list_clipper_webhooks", effect: "read", required: clipperFields.ClipperListWebhooksResult },
	"POST /api/v1/clipper/webhooks": { action: "subscribe_clipper_webhook", effect: "write", required: clipperFields.ClipperSubscribeWebhookResult, receipt: "ClipperSubscribeWebhookResult" },
	"DELETE /api/v1/clipper/webhooks/{subscriptionId}": { action: "delete_clipper_webhook", effect: "write", required: clipperFields.ClipperSubscribeWebhookResult, receipt: "ClipperSubscribeWebhookResult" },
};

export interface ClipperWriteOptions extends PosttuRequestOptions {
	/** Unique key for a Clipper command. Persist it and reuse it only for an identical retry. */
	idempotencyKey: string;
}

export interface PosttuRequestOptions {
	/** Receives idempotency metadata separately from a successful payload. */
	onReceipt?: (receipt: PosttuReceipt) => void;
	/** Additional headers merged with the request headers. */
	headers?: Record<string, string>;
	/** Optional AbortSignal to cancel the request. */
	signal?: AbortSignal;
	/** Per-request timeout override in milliseconds. */
	timeoutMs?: number;
	/** Per-request retry limit. A positive override opts writes into replay. Use only for idempotent operations. */
	maxRetries?: number;
}

export interface RawRequest {
	method: PosttuHttpMethod;
	path: string;
	params?: Record<string, string>;
	query?: unknown;
	body?: unknown;
	options?: PosttuRequestOptions & { idempotencyKey?: string };
}

export type RawRequestExecutor = <TResponse>(request: RawRequest) => Promise<TResponse>;

export interface PostsNamespace {
	/** List posts (`POST /api/v1/posts`) */
	list: (body?: PosttuPaths["POST /api/v1/posts"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/posts"]["response"]>;
	/** Create a post (`POST /api/v1/posts/create`) */
	create: (body: PosttuPaths["POST /api/v1/posts/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/posts/create"]["response"]>;
	/** Get a post by ID (`GET /api/v1/posts/{id}`) */
	get: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/posts/{id}"]["response"]>;
	/** Update a post by ID (`PATCH /api/v1/posts/{id}`) */
	update: (id: string, body?: PosttuPaths["PATCH /api/v1/posts/{id}"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/posts/{id}"]["response"]>;
	/** Delete a post (`DELETE /api/v1/posts/{id}`) */
	delete: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["DELETE /api/v1/posts/{id}"]["response"]>;
	/** Update a post (`POST /api/v1/posts/update`) */
	updatePost: (body: PosttuPaths["POST /api/v1/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/posts/update"]["response"]>;
	/** Approve posts (`POST /api/v1/posts/approve`) */
	approve: (body: PosttuPaths["POST /api/v1/posts/approve"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/posts/approve"]["response"]>;
	/** Reject posts (`POST /api/v1/posts/reject`) */
	reject: (body: PosttuPaths["POST /api/v1/posts/reject"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/posts/reject"]["response"]>;
	/** Move post to draft (`PATCH /api/v1/posts/draft`) */
	draft: (body: PosttuPaths["PATCH /api/v1/posts/draft"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/posts/draft"]["response"]>;
	/** Bulk upload posts (`POST /api/v1/posts/bulk`) */
	bulk: (body: PosttuPaths["POST /api/v1/posts/bulk"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/posts/bulk"]["response"]>;
	/** Get bulk upload status (`GET /api/v1/posts/bulk/status`) */
	bulkStatus: (query: PosttuPaths["GET /api/v1/posts/bulk/status"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/posts/bulk/status"]["response"]>;
}

export interface CalendarNamespace {
	/** Get calendar schedule (`POST /api/v1/calendar`) */
	list: (body?: PosttuPaths["POST /api/v1/calendar"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/calendar"]["response"]>;
}

export interface MediaNamespace {
	/** Request a signed upload URL (`POST /api/media/upload`) */
	upload: (body: PosttuPaths["POST /api/media/upload"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/media/upload"]["response"]>;
	/** List media (`GET /api/media`) */
	list: (query?: PosttuPaths["GET /api/media"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/media"]["response"]>;
	/** Check media verification status (`GET /api/media/{id}/status`) */
	status: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/media/{id}/status"]["response"]>;
	/** Finalize uploaded media (`POST /api/v1/media/finalize`) */
	finalize: (body: PosttuPaths["POST /api/v1/media/finalize"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/media/finalize"]["response"]>;
}

export interface TagsNamespace {
	/** List tags (`GET /api/v1/tags`) */
	list: (query?: PosttuPaths["GET /api/v1/tags"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tags"]["response"]>;
	/** Create a tag (`POST /api/v1/tags`) */
	create: (body: PosttuPaths["POST /api/v1/tags"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tags"]["response"]>;
	/** Update a tag (`PATCH /api/v1/tags/{id}`) */
	update: (id: string, body: PosttuPaths["PATCH /api/v1/tags/{id}"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/tags/{id}"]["response"]>;
	/** Delete a tag (`DELETE /api/v1/tags/{id}`) */
	delete: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["DELETE /api/v1/tags/{id}"]["response"]>;
	/** Add or remove a tag on an item (`PATCH /api/v1/tags/item`) */
	updateItem: (body: PosttuPaths["PATCH /api/v1/tags/item"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/tags/item"]["response"]>;
}

export interface InboxNamespace {
	/** Search inbox items (`POST /api/v1/inbox/search`) */
	search: (body: PosttuPaths["POST /api/v1/inbox/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/search"]["response"]>;
	/** List inbox items (`GET /api/v1/inbox`) */
	list: (query?: PosttuPaths["GET /api/v1/inbox"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/inbox"]["response"]>;
	/** Mark as read (`PATCH /api/v1/inbox/mark-read`) */
	markRead: (body: PosttuPaths["PATCH /api/v1/inbox/mark-read"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/inbox/mark-read"]["response"]>;
	/** Pin or unpin (`PATCH /api/v1/inbox/update-pin`) */
	updatePin: (body: PosttuPaths["PATCH /api/v1/inbox/update-pin"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/inbox/update-pin"]["response"]>;
	/** Set priority (`PATCH /api/v1/inbox/update-priority`) */
	updatePriority: (body: PosttuPaths["PATCH /api/v1/inbox/update-priority"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/inbox/update-priority"]["response"]>;
	/** Archive or unarchive (`PATCH /api/v1/inbox/update-archived`) */
	updateArchived: (body: PosttuPaths["PATCH /api/v1/inbox/update-archived"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/inbox/update-archived"]["response"]>;
	/** Send a comment (`POST /api/v1/inbox/send-comment`) */
	sendComment: (body: PosttuPaths["POST /api/v1/inbox/send-comment"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/send-comment"]["response"]>;
	/** Send a direct message (`POST /api/v1/inbox/send-message`) */
	sendMessage: (body: PosttuPaths["POST /api/v1/inbox/send-message"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/send-message"]["response"]>;
	/** Get message history (`POST /api/v1/inbox/message-history`) */
	messageHistory: (body: PosttuPaths["POST /api/v1/inbox/message-history"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/message-history"]["response"]>;
	/** Delete an inbox item or comment (`POST /api/v1/inbox/delete-item`) */
	deleteItem: (body: PosttuPaths["POST /api/v1/inbox/delete-item"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/delete-item"]["response"]>;
	/** Hide or unhide an inbox item (`POST /api/v1/inbox/hide-item`) */
	hideItem: (body: PosttuPaths["POST /api/v1/inbox/hide-item"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/hide-item"]["response"]>;
	/** Report an inbox item (`POST /api/v1/inbox/report-item`) */
	reportItem: (body: PosttuPaths["POST /api/v1/inbox/report-item"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/report-item"]["response"]>;
	/** Like an inbox item or comment (`POST /api/v1/inbox/like-item`) */
	likeItem: (body?: PosttuPaths["POST /api/v1/inbox/like-item"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/like-item"]["response"]>;
	/** Unlike an inbox item or comment (`POST /api/v1/inbox/unlike-item`) */
	unlikeItem: (body?: PosttuPaths["POST /api/v1/inbox/unlike-item"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/unlike-item"]["response"]>;
}

export interface BroadcastsNamespace {
	/** Create a broadcast (`POST /api/v1/broadcasts`) */
	create: (body: PosttuPaths["POST /api/v1/broadcasts"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/broadcasts"]["response"]>;
	/** List broadcast jobs (`GET /api/v1/broadcasts/list`) */
	list: (query?: PosttuPaths["GET /api/v1/broadcasts/list"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/broadcasts/list"]["response"]>;
	/** Get broadcast progress (`GET /api/v1/broadcasts/progress`) */
	progress: (query: PosttuPaths["GET /api/v1/broadcasts/progress"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/broadcasts/progress"]["response"]>;
	/** Cancel a broadcast (`POST /api/v1/broadcasts/cancel`) */
	cancel: (body: PosttuPaths["POST /api/v1/broadcasts/cancel"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/broadcasts/cancel"]["response"]>;
	/** Edit a broadcast (`POST /api/v1/broadcasts/edit`) */
	edit: (body: PosttuPaths["POST /api/v1/broadcasts/edit"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/broadcasts/edit"]["response"]>;
	/** Resume a broadcast (`POST /api/v1/broadcasts/resume`) */
	resume: (body: PosttuPaths["POST /api/v1/broadcasts/resume"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/broadcasts/resume"]["response"]>;
	/** Retry failed recipients (`POST /api/v1/broadcasts/retry-failed`) */
	retryFailed: (body: PosttuPaths["POST /api/v1/broadcasts/retry-failed"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/broadcasts/retry-failed"]["response"]>;
}

export interface ListeningNamespace {
	/** List tracked keywords (`GET /api/v1/inbox/listening/keywords`) */
	listKeywords: (options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/inbox/listening/keywords"]["response"]>;
	/** Create tracked keyword (`POST /api/v1/inbox/listening/keywords`) */
	createKeyword: (body: PosttuPaths["POST /api/v1/inbox/listening/keywords"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/inbox/listening/keywords"]["response"]>;
	/** Get tracked keyword (`GET /api/v1/inbox/listening/keywords/{id}`) */
	getKeyword: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/inbox/listening/keywords/{id}"]["response"]>;
	/** Update tracked keyword (`PATCH /api/v1/inbox/listening/keywords/{id}`) */
	updateKeyword: (id: string, body?: PosttuPaths["PATCH /api/v1/inbox/listening/keywords/{id}"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/inbox/listening/keywords/{id}"]["response"]>;
	/** Delete tracked keyword (`DELETE /api/v1/inbox/listening/keywords/{id}`) */
	deleteKeyword: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["DELETE /api/v1/inbox/listening/keywords/{id}"]["response"]>;
	/** Get listening analytics (`GET /api/v1/inbox/listening/analytics`) */
	analytics: (query?: PosttuPaths["GET /api/v1/inbox/listening/analytics"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/inbox/listening/analytics"]["response"]>;
}

export interface AutomationsNamespace {
	/** List Simple Automation templates (`GET /api/v1/automations/templates`) */
	listTemplates: (query?: PosttuPaths["GET /api/v1/automations/templates"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/automations/templates"]["response"]>;
	/** List Simple Automations (`GET /api/v1/automations`) */
	list: (query?: PosttuPaths["GET /api/v1/automations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/automations"]["response"]>;
	/** Create a Simple Automation (`POST /api/v1/automations`) */
	create: (body: PosttuPaths["POST /api/v1/automations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/automations"]["response"]>;
	/** Get a Simple Automation (`GET /api/v1/automations/{id}`) */
	get: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/automations/{id}"]["response"]>;
	/** Update a Simple Automation (`PATCH /api/v1/automations/{id}`) */
	update: (id: string, body?: PosttuPaths["PATCH /api/v1/automations/{id}"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/automations/{id}"]["response"]>;
	/** Delete a Simple Automation (`DELETE /api/v1/automations/{id}`) */
	delete: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["DELETE /api/v1/automations/{id}"]["response"]>;
	/** Pause or resume a Simple Automation (`POST /api/v1/automations/{id}/active`) */
	setActive: (id: string, body: PosttuPaths["POST /api/v1/automations/{id}/active"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/automations/{id}/active"]["response"]>;
	/** Convert Simple Automation to Advanced Workflow (`POST /api/v1/automations/{id}/convert-to-dag`) */
	convertToDag: (id: string, body?: PosttuPaths["POST /api/v1/automations/{id}/convert-to-dag"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/automations/{id}/convert-to-dag"]["response"]>;
	/** Dry-run Simple Automation rules (`POST /api/v1/automations/{id}/dry-run`) */
	dryRun: (id: string, body?: PosttuPaths["POST /api/v1/automations/{id}/dry-run"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/automations/{id}/dry-run"]["response"]>;
	/** Attach, mute, or customize a Simple Automation on posts (`POST /api/v1/automations/{id}/posts`) */
	attachPosts: (id: string, body: PosttuPaths["POST /api/v1/automations/{id}/posts"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/automations/{id}/posts"]["response"]>;
}

export interface ClipperNamespace {
	/** Check Clipper access (`GET /api/v1/clipper/capabilities`) */
	capabilities: (options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/capabilities"]["response"]>;
	/** Find recordings (`GET /api/v1/clipper/sources`) */
	listSources: (query?: PosttuPaths["GET /api/v1/clipper/sources"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/sources"]["response"]>;
	/** List Clipper projects (`GET /api/v1/clipper/projects`) */
	listProjects: (query?: PosttuPaths["GET /api/v1/clipper/projects"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/projects"]["response"]>;
	/** Start a private Clipper project (`POST /api/v1/clipper/projects`) */
	start: (body: PosttuPaths["POST /api/v1/clipper/projects"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects"]["response"]>;
	/** Inspect a Clipper project (`GET /api/v1/clipper/projects/{projectId}`) */
	getProject: (projectId: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/projects/{projectId}"]["response"]>;
	/** Remove a Clipper project (`DELETE /api/v1/clipper/projects/{projectId}`) */
	deleteProject: (projectId: string, body: PosttuPaths["DELETE /api/v1/clipper/projects/{projectId}"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["DELETE /api/v1/clipper/projects/{projectId}"]["response"]>;
	/** Read a transcript excerpt (`POST /api/v1/clipper/projects/{projectId}/excerpts`) */
	readExcerpt: (projectId: string, body?: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/excerpts"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/excerpts"]["response"]>;
	/** List show presets (`GET /api/v1/clipper/presets`) */
	listPresets: (query?: PosttuPaths["GET /api/v1/clipper/presets"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/presets"]["response"]>;
	/** Check Clipper progress (`GET /api/v1/clipper/operations/{operationId}`) */
	getOperation: (operationId: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/operations/{operationId}"]["response"]>;
	/** Recover a Clipper receipt (`POST /api/v1/clipper/operations/lookup`) */
	findOperation: (body: PosttuPaths["POST /api/v1/clipper/operations/lookup"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/operations/lookup"]["response"]>;
	/** Edit private clips (`POST /api/v1/clipper/projects/{projectId}/edits`) */
	editProject: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/edits"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/edits"]["response"]>;
	/** Render a kept cut (`POST /api/v1/clipper/projects/{projectId}/renders`) */
	renderCut: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/renders"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/renders"]["response"]>;
	/** Cancel an active Clipper job (`POST /api/v1/clipper/projects/{projectId}/cancel`) */
	cancelJob: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/cancel"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/cancel"]["response"]>;
	/** Review project removal (`POST /api/v1/clipper/projects/{projectId}/deletion-preview`) */
	previewDeletion: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/deletion-preview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/deletion-preview"]["response"]>;
	/** Prepare transcript export (`POST /api/v1/clipper/projects/{projectId}/exports`) */
	exportTranscript: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/exports"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/exports"]["response"]>;
	/** Read transcript export (`GET /api/v1/clipper/exports/{exportId}`) */
	readExport: (exportId: string, query?: PosttuPaths["GET /api/v1/clipper/exports/{exportId}"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/exports/{exportId}"]["response"]>;
	/** Estimate Clipper credits (`POST /api/v1/clipper/estimates`) */
	estimate: (body: PosttuPaths["POST /api/v1/clipper/estimates"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/estimates"]["response"]>;
	/** Check a Clipper estimate (`GET /api/v1/clipper/estimates/{estimateId}`) */
	getEstimate: (estimateId: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/estimates/{estimateId}"]["response"]>;
	/** Suggest more private cuts (`POST /api/v1/clipper/projects/{projectId}/suggestions`) */
	suggestCuts: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/suggestions"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/suggestions"]["response"]>;
	/** Reframe one private cut (`POST /api/v1/clipper/projects/{projectId}/reframes`) */
	reframeCut: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/reframes"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/reframes"]["response"]>;
	/** Translate private captions (`POST /api/v1/clipper/projects/{projectId}/translations`) */
	translateCaptions: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/translations"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/translations"]["response"]>;
	/** Search video frames (`POST /api/v1/clipper/projects/{projectId}/visual-search`) */
	searchVideo: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/visual-search"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/visual-search"]["response"]>;
	/** Retry approved Clipper work (`POST /api/v1/clipper/projects/{projectId}/retry`) */
	retryJob: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/retry"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/retry"]["response"]>;
	/** Preview clip versions (`POST /api/v1/clipper/projects/{projectId}/variants`) */
	prepareVariants: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/variants"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/variants"]["response"]>;
	/** Save clip versions (`POST /api/v1/clipper/projects/{projectId}/variants/apply`) */
	applyVariants: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/variants/apply"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/variants/apply"]["response"]>;
	/** Find draft destinations (`GET /api/v1/clipper/projects/{projectId}/draft-channels`) */
	listDraftChannels: (projectId: string, query: PosttuPaths["GET /api/v1/clipper/projects/{projectId}/draft-channels"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/projects/{projectId}/draft-channels"]["response"]>;
	/** Preview private drafts (`POST /api/v1/clipper/projects/{projectId}/drafts/preview`) */
	prepareDrafts: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/drafts/preview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/drafts/preview"]["response"]>;
	/** Save private drafts (`POST /api/v1/clipper/projects/{projectId}/drafts`) */
	createDrafts: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/drafts"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/drafts"]["response"]>;
	/** Compare clip performance (`GET /api/v1/clipper/projects/{projectId}/performance`) */
	getPerformance: (projectId: string, query?: PosttuPaths["GET /api/v1/clipper/projects/{projectId}/performance"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/projects/{projectId}/performance"]["response"]>;
	/** Find approved passages (`POST /api/v1/clipper/search`) */
	searchMoments: (body: PosttuPaths["POST /api/v1/clipper/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/search"]["response"]>;
	/** Read translated captions (`POST /api/v1/clipper/projects/{projectId}/translations/read`) */
	getTranslation: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/translations/read"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/translations/read"]["response"]>;
	/** Revise or switch captions (`POST /api/v1/clipper/projects/{projectId}/translations/review`) */
	updateTranslation: (projectId: string, body: PosttuPaths["POST /api/v1/clipper/projects/{projectId}/translations/review"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/projects/{projectId}/translations/review"]["response"]>;
	/** Review visual matches (`GET /api/v1/clipper/projects/{projectId}/visual-matches`) */
	getVisualMatches: (projectId: string, query: PosttuPaths["GET /api/v1/clipper/projects/{projectId}/visual-matches"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/projects/{projectId}/visual-matches"]["response"]>;
	/** Browse podcast episodes (`POST /api/v1/clipper/podcasts`) */
	listEpisodes: (body: PosttuPaths["POST /api/v1/clipper/podcasts"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/podcasts"]["response"]>;
	/** Find a published recording (`POST /api/v1/clipper/sources/post`) */
	resolvePost: (body: PosttuPaths["POST /api/v1/clipper/sources/post"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/sources/post"]["response"]>;
	/** Import a private recording (`POST /api/v1/clipper/imports`) */
	importSource: (body: PosttuPaths["POST /api/v1/clipper/imports"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/imports"]["response"]>;
	/** Cancel a recording import (`POST /api/v1/clipper/imports/{operationId}/cancel`) */
	cancelImport: (operationId: string, body: PosttuPaths["POST /api/v1/clipper/imports/{operationId}/cancel"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/imports/{operationId}/cancel"]["response"]>;
	/** Preview a private story (`POST /api/v1/clipper/stories/preview`) */
	prepareStory: (body: PosttuPaths["POST /api/v1/clipper/stories/preview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/stories/preview"]["response"]>;
	/** Assemble a private story (`POST /api/v1/clipper/stories`) */
	createStory: (body: PosttuPaths["POST /api/v1/clipper/stories"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/stories"]["response"]>;
	/** Trace a recording (`GET /api/v1/clipper/projects/{projectId}/source-map`) */
	readSourceMap: (projectId: string, query: PosttuPaths["GET /api/v1/clipper/projects/{projectId}/source-map"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/projects/{projectId}/source-map"]["response"]>;
	/** List Clipper rules and channels (`GET /api/v1/clipper/rules`) */
	listRules: (query?: PosttuPaths["GET /api/v1/clipper/rules"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/rules"]["response"]>;
	/** Save a paused Clipper rule (`POST /api/v1/clipper/rules`) */
	saveRule: (body: PosttuPaths["POST /api/v1/clipper/rules"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/rules"]["response"]>;
	/** Preview a Clipper rule (`POST /api/v1/clipper/rules/preview`) */
	previewRule: (body: PosttuPaths["POST /api/v1/clipper/rules/preview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/clipper/rules/preview"]["response"]>;
	/** Pause a Clipper rule (`POST /api/v1/clipper/rules/{ruleId}/pause`) */
	pauseRule: (ruleId: string, body: PosttuPaths["POST /api/v1/clipper/rules/{ruleId}/pause"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/rules/{ruleId}/pause"]["response"]>;
	/** List Clipper webhooks (`GET /api/v1/clipper/webhooks`) */
	listWebhooks: (options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/clipper/webhooks"]["response"]>;
	/** Propose a Clipper webhook (`POST /api/v1/clipper/webhooks`) */
	subscribeWebhook: (body: PosttuPaths["POST /api/v1/clipper/webhooks"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["POST /api/v1/clipper/webhooks"]["response"]>;
	/** Remove a Clipper webhook (`DELETE /api/v1/clipper/webhooks/{subscriptionId}`) */
	deleteWebhook: (subscriptionId: string, body: PosttuPaths["DELETE /api/v1/clipper/webhooks/{subscriptionId}"]["body"], options: ClipperWriteOptions) => Promise<PosttuPaths["DELETE /api/v1/clipper/webhooks/{subscriptionId}"]["response"]>;
}

export interface WebhooksNamespace {
	/** List recent webhook payloads (`GET /api/v1/webhooks/messages`) */
	messages: (query: PosttuPaths["GET /api/v1/webhooks/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/webhooks/messages"]["response"]>;
	/** List supported webhook events (`GET /api/v1/webhooks/events`) */
	events: (options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/webhooks/events"]["response"]>;
	/** List workspace webhooks (`GET /api/v1/webhooks`) */
	list: (query?: PosttuPaths["GET /api/v1/webhooks"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/webhooks"]["response"]>;
	/** Create a workspace webhook (`POST /api/v1/webhooks`) */
	create: (body: PosttuPaths["POST /api/v1/webhooks"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/webhooks"]["response"]>;
	/** Get a workspace webhook (`GET /api/v1/webhooks/{id}`) */
	get: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/webhooks/{id}"]["response"]>;
	/** Update a workspace webhook (`PATCH /api/v1/webhooks/{id}`) */
	update: (id: string, body?: PosttuPaths["PATCH /api/v1/webhooks/{id}"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/webhooks/{id}"]["response"]>;
	/** Delete a workspace webhook (`DELETE /api/v1/webhooks/{id}`) */
	delete: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["DELETE /api/v1/webhooks/{id}"]["response"]>;
}

export interface WorkflowsNamespace {
	/** List available workflow pieces (`GET /api/v1/workflow/pieces`) */
	listPieces: (query?: PosttuPaths["GET /api/v1/workflow/pieces"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow/pieces"]["response"]>;
	/** Get single workflow piece details (`GET /api/v1/workflow/pieces/{pieceName}`) */
	getPiece: (pieceName: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow/pieces/{pieceName}"]["response"]>;
	/** List piece connections (`GET /api/v1/workflow/connections`) */
	listConnections: (query?: PosttuPaths["GET /api/v1/workflow/connections"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow/connections"]["response"]>;
	/** List workflows (`GET /api/v1/workflow`) */
	list: (query?: PosttuPaths["GET /api/v1/workflow"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow"]["response"]>;
	/** Create a workflow (`POST /api/v1/workflow`) */
	create: (body: PosttuPaths["POST /api/v1/workflow"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/workflow"]["response"]>;
	/** Get a workflow (`GET /api/v1/workflow/{id}`) */
	get: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow/{id}"]["response"]>;
	/** Update a workflow (`PATCH /api/v1/workflow/{id}`) */
	update: (id: string, body: PosttuPaths["PATCH /api/v1/workflow/{id}"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["PATCH /api/v1/workflow/{id}"]["response"]>;
	/** Delete a workflow (`DELETE /api/v1/workflow/{id}`) */
	delete: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["DELETE /api/v1/workflow/{id}"]["response"]>;
	/** Publish a workflow draft (`POST /api/v1/workflow/{id}/publish`) */
	publish: (id: string, body?: PosttuPaths["POST /api/v1/workflow/{id}/publish"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/workflow/{id}/publish"]["response"]>;
	/** Activate or deactivate a workflow (`POST /api/v1/workflow/{id}/active`) */
	setActive: (id: string, body: PosttuPaths["POST /api/v1/workflow/{id}/active"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/workflow/{id}/active"]["response"]>;
	/** Get workflow webhook URL (`GET /api/v1/workflow/{id}/webhook`) */
	getWebhook: (id: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow/{id}/webhook"]["response"]>;
	/** Set workflow trigger (`POST /api/v1/workflow/{id}/trigger`) */
	trigger: (id: string, body: PosttuPaths["POST /api/v1/workflow/{id}/trigger"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/workflow/{id}/trigger"]["response"]>;
	/** Upsert a workflow step (`POST /api/v1/workflow/{id}/step`) */
	addStep: (id: string, body: PosttuPaths["POST /api/v1/workflow/{id}/step"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/workflow/{id}/step"]["response"]>;
	/** Delete a workflow step (`DELETE /api/v1/workflow/{id}/step/{stepId}`) */
	deleteStep: (id: string, stepId: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["DELETE /api/v1/workflow/{id}/step/{stepId}"]["response"]>;
	/** Test run a workflow (`POST /api/v1/workflow/{id}/test`) */
	test: (id: string, body?: PosttuPaths["POST /api/v1/workflow/{id}/test"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/workflow/{id}/test"]["response"]>;
	/** Get workflow runs (`GET /api/v1/workflow/{id}/runs`) */
	listRuns: (id: string, query?: PosttuPaths["GET /api/v1/workflow/{id}/runs"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow/{id}/runs"]["response"]>;
	/** Get run details (`GET /api/v1/workflow/runs/{runId}`) */
	getRun: (runId: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/workflow/runs/{runId}"]["response"]>;
	/** Cancel a running workflow (`POST /api/v1/workflow/runs/{runId}/cancel`) */
	cancelRun: (runId: string, options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/workflow/runs/{runId}/cancel"]["response"]>;
}

export interface ProfileNamespace {
	/** Resolve a cross-platform profile overview (`POST /api/v1/profile/overview`) */
	overview: (body: PosttuPaths["POST /api/v1/profile/overview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/profile/overview"]["response"]>;
}

export interface OnlyfansNamespace {
	/** Get the authenticated OnlyFans creator profile (`GET /api/v1/onlyfans/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/onlyfans/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/account/me"]["response"]>;
	/** Get the authenticated OnlyFans creator profile (`POST /api/v1/onlyfans/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/onlyfans/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/account/me"]["response"]>;
	/** Get OnlyFans subscriber counts (`GET /api/v1/onlyfans/subscribers/count`) */
	subscribersCount: (query: PosttuPaths["GET /api/v1/onlyfans/subscribers/count"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/subscribers/count"]["response"]>;
	/** List OnlyFans posts (`GET /api/v1/onlyfans/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/onlyfans/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/posts"]["response"]>;
	/** List OnlyFans posts (`POST /api/v1/onlyfans/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/onlyfans/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/posts/list"]["response"]>;
	/** List scheduled OnlyFans posts (`GET /api/v1/onlyfans/posts/scheduled`) */
	postsScheduled: (query: PosttuPaths["GET /api/v1/onlyfans/posts/scheduled"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/posts/scheduled"]["response"]>;
	/** List scheduled OnlyFans posts (`POST /api/v1/onlyfans/posts/scheduled/list`) */
	postsScheduledList: (body: PosttuPaths["POST /api/v1/onlyfans/posts/scheduled/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/posts/scheduled/list"]["response"]>;
	/** Read the OnlyFans calendar (`GET /api/v1/onlyfans/schedules/calendar`) */
	schedulesCalendarGet: (query: PosttuPaths["GET /api/v1/onlyfans/schedules/calendar"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/schedules/calendar"]["response"]>;
	/** Read the OnlyFans calendar (`POST /api/v1/onlyfans/schedules/calendar`) */
	schedulesCalendar: (body: PosttuPaths["POST /api/v1/onlyfans/schedules/calendar"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/schedules/calendar"]["response"]>;
	/** List OnlyFans posts saved for later (`GET /api/v1/onlyfans/schedules/later/post`) */
	schedulesLaterPostGet: (query: PosttuPaths["GET /api/v1/onlyfans/schedules/later/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/schedules/later/post"]["response"]>;
	/** List OnlyFans posts saved for later (`POST /api/v1/onlyfans/schedules/later/post`) */
	schedulesLaterPost: (body: PosttuPaths["POST /api/v1/onlyfans/schedules/later/post"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/schedules/later/post"]["response"]>;
	/** List OnlyFans chats saved for later (`GET /api/v1/onlyfans/schedules/later/chat`) */
	schedulesLaterChatGet: (query: PosttuPaths["GET /api/v1/onlyfans/schedules/later/chat"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/schedules/later/chat"]["response"]>;
	/** List OnlyFans chats saved for later (`POST /api/v1/onlyfans/schedules/later/chat`) */
	schedulesLaterChat: (body: PosttuPaths["POST /api/v1/onlyfans/schedules/later/chat"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/schedules/later/chat"]["response"]>;
	/** Get an OnlyFans post (`GET /api/v1/onlyfans/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/onlyfans/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/posts/item"]["response"]>;
	/** Get an OnlyFans post (`POST /api/v1/onlyfans/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/onlyfans/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/posts/get"]["response"]>;
	/** Update an OnlyFans post (`POST /api/v1/onlyfans/posts/update`) */
	postsUpdate: (body: PosttuPaths["POST /api/v1/onlyfans/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/posts/update"]["response"]>;
	/** Delete an OnlyFans post (`POST /api/v1/onlyfans/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/onlyfans/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/posts/delete"]["response"]>;
	/** Get OnlyFans media by IDs (`POST /api/v1/onlyfans/media/get`) */
	mediaGet: (body: PosttuPaths["POST /api/v1/onlyfans/media/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/media/get"]["response"]>;
	/** List OnlyFans media vaults (`POST /api/v1/onlyfans/vault`) */
	vault: (body: PosttuPaths["POST /api/v1/onlyfans/vault"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/vault"]["response"]>;
	/** List OnlyFans vault folder media (`GET /api/v1/onlyfans/vault/folders`) */
	vaultFoldersGet: (query: PosttuPaths["GET /api/v1/onlyfans/vault/folders"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/vault/folders"]["response"]>;
	/** List OnlyFans vault folder media (`POST /api/v1/onlyfans/vault/folders`) */
	vaultFolders: (body: PosttuPaths["POST /api/v1/onlyfans/vault/folders"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/vault/folders"]["response"]>;
	/** List OnlyFans conversations (`GET /api/v1/onlyfans/conversations`) */
	conversationsGet: (query: PosttuPaths["GET /api/v1/onlyfans/conversations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/conversations"]["response"]>;
	/** List OnlyFans conversations (`POST /api/v1/onlyfans/conversations`) */
	conversations: (body: PosttuPaths["POST /api/v1/onlyfans/conversations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/conversations"]["response"]>;
	/** Get the OnlyFans inbox overview (`GET /api/v1/onlyfans/conversations/inbox`) */
	conversationsInboxGet: (query: PosttuPaths["GET /api/v1/onlyfans/conversations/inbox"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/conversations/inbox"]["response"]>;
	/** Get the OnlyFans inbox overview (`POST /api/v1/onlyfans/conversations/inbox`) */
	conversationsInbox: (body: PosttuPaths["POST /api/v1/onlyfans/conversations/inbox"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/conversations/inbox"]["response"]>;
	/** Get OnlyFans conversation messages (`GET /api/v1/onlyfans/conversations/messages`) */
	conversationsMessagesGet: (query: PosttuPaths["GET /api/v1/onlyfans/conversations/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/conversations/messages"]["response"]>;
	/** Get OnlyFans conversation messages (`POST /api/v1/onlyfans/conversations/messages`) */
	conversationsMessages: (body: PosttuPaths["POST /api/v1/onlyfans/conversations/messages"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/conversations/messages"]["response"]>;
	/** List OnlyFans conversation users (`GET /api/v1/onlyfans/conversations/users`) */
	conversationsUsersGet: (query: PosttuPaths["GET /api/v1/onlyfans/conversations/users"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/conversations/users"]["response"]>;
	/** List OnlyFans conversation users (`POST /api/v1/onlyfans/conversations/users`) */
	conversationsUsers: (body: PosttuPaths["POST /api/v1/onlyfans/conversations/users"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/conversations/users"]["response"]>;
	/** Send an OnlyFans direct message (`POST /api/v1/onlyfans/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/onlyfans/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/conversations/message/send"]["response"]>;
	/** Get OnlyFans message statistics (`GET /api/v1/onlyfans/conversations/message/stats`) */
	conversationsMessageStatsGet: (query: PosttuPaths["GET /api/v1/onlyfans/conversations/message/stats"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/conversations/message/stats"]["response"]>;
	/** Get OnlyFans message statistics (`POST /api/v1/onlyfans/conversations/message/stats`) */
	conversationsMessageStats: (body: PosttuPaths["POST /api/v1/onlyfans/conversations/message/stats"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/conversations/message/stats"]["response"]>;
	/** List OnlyFans lists (`GET /api/v1/onlyfans/lists`) */
	listsGet: (query: PosttuPaths["GET /api/v1/onlyfans/lists"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/lists"]["response"]>;
	/** List OnlyFans lists (`POST /api/v1/onlyfans/lists`) */
	lists: (body: PosttuPaths["POST /api/v1/onlyfans/lists"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/lists"]["response"]>;
	/** List OnlyFans members or look up users (`POST /api/v1/onlyfans/lists/members`) */
	listsMembers: (body: PosttuPaths["POST /api/v1/onlyfans/lists/members"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/lists/members"]["response"]>;
	/** Add a fan to an OnlyFans list (`POST /api/v1/onlyfans/lists/members/add`) */
	listsMembersAdd: (body: PosttuPaths["POST /api/v1/onlyfans/lists/members/add"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/lists/members/add"]["response"]>;
	/** Remove a fan from an OnlyFans list (`POST /api/v1/onlyfans/lists/members/remove`) */
	listsMembersRemove: (body: PosttuPaths["POST /api/v1/onlyfans/lists/members/remove"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/lists/members/remove"]["response"]>;
	/** Update an OnlyFans fan record (`POST /api/v1/onlyfans/fans/update`) */
	fansUpdate: (body: PosttuPaths["POST /api/v1/onlyfans/fans/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/fans/update"]["response"]>;
	/** List blocked OnlyFans fans (`GET /api/v1/onlyfans/fans/blocked`) */
	fansBlockedGet: (query: PosttuPaths["GET /api/v1/onlyfans/fans/blocked"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/fans/blocked"]["response"]>;
	/** List blocked OnlyFans fans (`POST /api/v1/onlyfans/fans/blocked`) */
	fansBlocked: (body: PosttuPaths["POST /api/v1/onlyfans/fans/blocked"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/fans/blocked"]["response"]>;
	/** List restricted OnlyFans fans (`GET /api/v1/onlyfans/fans/restricted`) */
	fansRestrictedGet: (query: PosttuPaths["GET /api/v1/onlyfans/fans/restricted"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/fans/restricted"]["response"]>;
	/** List restricted OnlyFans fans (`POST /api/v1/onlyfans/fans/restricted`) */
	fansRestricted: (body: PosttuPaths["POST /api/v1/onlyfans/fans/restricted"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/fans/restricted"]["response"]>;
	/** List blocked OnlyFans fans (`POST /api/v1/onlyfans/fans/block`) */
	fansBlock: (body: PosttuPaths["POST /api/v1/onlyfans/fans/block"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/fans/block"]["response"]>;
	/** List restricted OnlyFans fans (`POST /api/v1/onlyfans/fans/restrict`) */
	fansRestrict: (body: PosttuPaths["POST /api/v1/onlyfans/fans/restrict"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/fans/restrict"]["response"]>;
	/** List OnlyFans subscribers (`GET /api/v1/onlyfans/subscriptions`) */
	subscriptionsGet: (query: PosttuPaths["GET /api/v1/onlyfans/subscriptions"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/onlyfans/subscriptions"]["response"]>;
	/** List OnlyFans subscribers (`POST /api/v1/onlyfans/subscriptions`) */
	subscriptions: (body: PosttuPaths["POST /api/v1/onlyfans/subscriptions"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/onlyfans/subscriptions"]["response"]>;
}

export interface FanslyNamespace {
	/** Generate Fansly permissions payload (`POST /api/v1/fansly/account/permissions`) */
	accountPermissions: (body?: PosttuPaths["POST /api/v1/fansly/account/permissions"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/account/permissions"]["response"]>;
	/** Get the authenticated Fansly creator profile (`GET /api/v1/fansly/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/fansly/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/account/me"]["response"]>;
	/** Get the authenticated Fansly creator profile (`POST /api/v1/fansly/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/fansly/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/account/me"]["response"]>;
	/** List Fansly tip goals (`GET /api/v1/fansly/tip-goals`) */
	tipGoalsGet: (query: PosttuPaths["GET /api/v1/fansly/tip-goals"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/tip-goals"]["response"]>;
	/** List Fansly tip goals (`POST /api/v1/fansly/tip-goals`) */
	tipGoals: (body: PosttuPaths["POST /api/v1/fansly/tip-goals"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/tip-goals"]["response"]>;
	/** Create a Fansly tip goal (`POST /api/v1/fansly/tip-goals/create`) */
	tipGoalsCreate: (body: PosttuPaths["POST /api/v1/fansly/tip-goals/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/tip-goals/create"]["response"]>;
	/** Block a Fansly user (`POST /api/v1/fansly/fans/block`) */
	fansBlock: (body: PosttuPaths["POST /api/v1/fansly/fans/block"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/block"]["response"]>;
	/** Unblock a Fansly user (`POST /api/v1/fansly/fans/unblock`) */
	fansUnblock: (body: PosttuPaths["POST /api/v1/fansly/fans/unblock"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/unblock"]["response"]>;
	/** Mute a Fansly user (`POST /api/v1/fansly/fans/mute`) */
	fansMute: (body: PosttuPaths["POST /api/v1/fansly/fans/mute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/mute"]["response"]>;
	/** Unmute a Fansly user (`POST /api/v1/fansly/fans/unmute`) */
	fansUnmute: (body: PosttuPaths["POST /api/v1/fansly/fans/unmute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/unmute"]["response"]>;
	/** Mark a Fansly user as VIP (`POST /api/v1/fansly/fans/vip`) */
	fansVip: (body: PosttuPaths["POST /api/v1/fansly/fans/vip"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/vip"]["response"]>;
	/** Remove VIP from a Fansly user (`POST /api/v1/fansly/fans/unvip`) */
	fansUnvip: (body: PosttuPaths["POST /api/v1/fansly/fans/unvip"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/unvip"]["response"]>;
	/** Report a Fansly user (`POST /api/v1/fansly/fans/report`) */
	fansReport: (body: PosttuPaths["POST /api/v1/fansly/fans/report"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/report"]["response"]>;
	/** List Fansly followers (`GET /api/v1/fansly/followers`) */
	followersGet: (query: PosttuPaths["GET /api/v1/fansly/followers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/followers"]["response"]>;
	/** List Fansly followers (`POST /api/v1/fansly/followers`) */
	followers: (body: PosttuPaths["POST /api/v1/fansly/followers"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/followers"]["response"]>;
	/** Delete a Fansly post (`POST /api/v1/fansly/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/fansly/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/delete"]["response"]>;
	/** List Fansly posts (`GET /api/v1/fansly/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/fansly/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/posts"]["response"]>;
	/** List Fansly posts (`POST /api/v1/fansly/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/fansly/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/list"]["response"]>;
	/** Create a Fansly post comment (`POST /api/v1/fansly/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/fansly/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/comments/create"]["response"]>;
	/** Delete a Fansly post comment (`POST /api/v1/fansly/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/fansly/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/comments/delete"]["response"]>;
	/** Edit a Fansly post (`POST /api/v1/fansly/posts/edit`) */
	postsEdit: (body: PosttuPaths["POST /api/v1/fansly/posts/edit"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/edit"]["response"]>;
	/** Create a Fansly post reply (`POST /api/v1/fansly/posts/reply/create`) */
	postsReplyCreate: (body: PosttuPaths["POST /api/v1/fansly/posts/reply/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/reply/create"]["response"]>;
	/** Schedule a Fansly post (`POST /api/v1/fansly/posts/schedule`) */
	postsSchedule: (body: PosttuPaths["POST /api/v1/fansly/posts/schedule"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/schedule"]["response"]>;
	/** List scheduled Fansly posts (`GET /api/v1/fansly/posts/scheduled`) */
	postsScheduled: (query: PosttuPaths["GET /api/v1/fansly/posts/scheduled"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/posts/scheduled"]["response"]>;
	/** List scheduled Fansly posts (`POST /api/v1/fansly/posts/scheduled/list`) */
	postsScheduledList: (body: PosttuPaths["POST /api/v1/fansly/posts/scheduled/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/scheduled/list"]["response"]>;
	/** Cancel a scheduled Fansly post (`POST /api/v1/fansly/posts/scheduled/cancel`) */
	postsScheduledCancel: (body: PosttuPaths["POST /api/v1/fansly/posts/scheduled/cancel"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/scheduled/cancel"]["response"]>;
	/** Get the Fansly home timeline (`GET /api/v1/fansly/posts/timeline/home`) */
	postsTimelineHomeGet: (query: PosttuPaths["GET /api/v1/fansly/posts/timeline/home"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/posts/timeline/home"]["response"]>;
	/** Get the Fansly home timeline (`POST /api/v1/fansly/posts/timeline/home`) */
	postsTimelineHome: (body: PosttuPaths["POST /api/v1/fansly/posts/timeline/home"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/timeline/home"]["response"]>;
	/** Get a Fansly list timeline (`GET /api/v1/fansly/posts/timeline/list`) */
	postsTimelineListGet: (query: PosttuPaths["GET /api/v1/fansly/posts/timeline/list"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/posts/timeline/list"]["response"]>;
	/** Get a Fansly list timeline (`POST /api/v1/fansly/posts/timeline/list`) */
	postsTimelineList: (body: PosttuPaths["POST /api/v1/fansly/posts/timeline/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/timeline/list"]["response"]>;
	/** Like a Fansly post (`POST /api/v1/fansly/posts/like`) */
	postsLike: (body: PosttuPaths["POST /api/v1/fansly/posts/like"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/like"]["response"]>;
	/** Unlike a Fansly post (`POST /api/v1/fansly/posts/unlike`) */
	postsUnlike: (body: PosttuPaths["POST /api/v1/fansly/posts/unlike"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/posts/unlike"]["response"]>;
	/** List Fansly media vaults (`GET /api/v1/fansly/vault`) */
	vaultGet: (query: PosttuPaths["GET /api/v1/fansly/vault"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/vault"]["response"]>;
	/** List Fansly media vaults (`POST /api/v1/fansly/vault`) */
	vault: (body: PosttuPaths["POST /api/v1/fansly/vault"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/vault"]["response"]>;
	/** List Fansly vault album media (`GET /api/v1/fansly/vault/folders`) */
	vaultFoldersGet: (query: PosttuPaths["GET /api/v1/fansly/vault/folders"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/vault/folders"]["response"]>;
	/** List Fansly vault album media (`POST /api/v1/fansly/vault/folders`) */
	vaultFolders: (body: PosttuPaths["POST /api/v1/fansly/vault/folders"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/vault/folders"]["response"]>;
	/** Get Fansly media by IDs (`POST /api/v1/fansly/media/get`) */
	mediaGet: (body: PosttuPaths["POST /api/v1/fansly/media/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/media/get"]["response"]>;
	/** Get Fansly account media offers by IDs (`POST /api/v1/fansly/media/account/get`) */
	mediaAccountGet: (body: PosttuPaths["POST /api/v1/fansly/media/account/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/media/account/get"]["response"]>;
	/** Get Fansly media bundles by IDs (`POST /api/v1/fansly/media/bundles/get`) */
	mediaBundlesGet: (body: PosttuPaths["POST /api/v1/fansly/media/bundles/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/media/bundles/get"]["response"]>;
	/** Update Fansly media offer permissions (`POST /api/v1/fansly/media/permissions/update`) */
	mediaPermissionsUpdate: (body: PosttuPaths["POST /api/v1/fansly/media/permissions/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/media/permissions/update"]["response"]>;
	/** Get Fansly media purchase history (`POST /api/v1/fansly/media/purchase-history`) */
	mediaPurchaseHistory: (body: PosttuPaths["POST /api/v1/fansly/media/purchase-history"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/media/purchase-history"]["response"]>;
	/** List Fansly media offers by location (`GET /api/v1/fansly/media/offers/location`) */
	mediaOffersLocationGet: (query: PosttuPaths["GET /api/v1/fansly/media/offers/location"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/media/offers/location"]["response"]>;
	/** List Fansly media offers by location (`POST /api/v1/fansly/media/offers/location`) */
	mediaOffersLocation: (body: PosttuPaths["POST /api/v1/fansly/media/offers/location"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/media/offers/location"]["response"]>;
	/** Delete Fansly media (`POST /api/v1/fansly/media/delete`) */
	mediaDelete: (body: PosttuPaths["POST /api/v1/fansly/media/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/media/delete"]["response"]>;
	/** Create a Fansly vault album (`POST /api/v1/fansly/vault/folders/create`) */
	vaultFoldersCreate: (body: PosttuPaths["POST /api/v1/fansly/vault/folders/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/vault/folders/create"]["response"]>;
	/** List Fansly walls (`GET /api/v1/fansly/walls`) */
	wallsGet: (query: PosttuPaths["GET /api/v1/fansly/walls"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/walls"]["response"]>;
	/** List Fansly walls (`POST /api/v1/fansly/walls`) */
	walls: (body: PosttuPaths["POST /api/v1/fansly/walls"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/walls"]["response"]>;
	/** Create a Fansly wall (`POST /api/v1/fansly/walls/create`) */
	wallsCreate: (body: PosttuPaths["POST /api/v1/fansly/walls/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/walls/create"]["response"]>;
	/** Reorder Fansly walls (`POST /api/v1/fansly/walls/order`) */
	wallsOrder: (body: PosttuPaths["POST /api/v1/fansly/walls/order"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/walls/order"]["response"]>;
	/** Delete a Fansly wall (`POST /api/v1/fansly/walls/delete`) */
	wallsDelete: (body: PosttuPaths["POST /api/v1/fansly/walls/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/walls/delete"]["response"]>;
	/** Add a post to Fansly walls (`POST /api/v1/fansly/walls/posts/add`) */
	wallsPostsAdd: (body: PosttuPaths["POST /api/v1/fansly/walls/posts/add"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/walls/posts/add"]["response"]>;
	/** Remove a post from a Fansly wall (`POST /api/v1/fansly/walls/posts/remove`) */
	wallsPostsRemove: (body: PosttuPaths["POST /api/v1/fansly/walls/posts/remove"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/walls/posts/remove"]["response"]>;
	/** Get unread Fansly messages (`GET /api/v1/fansly/conversations/unread-count`) */
	conversationsUnreadCountGet: (query: PosttuPaths["GET /api/v1/fansly/conversations/unread-count"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/conversations/unread-count"]["response"]>;
	/** Get unread Fansly messages (`POST /api/v1/fansly/conversations/unread-count`) */
	conversationsUnreadCount: (body: PosttuPaths["POST /api/v1/fansly/conversations/unread-count"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/unread-count"]["response"]>;
	/** Acknowledge Fansly messages (`POST /api/v1/fansly/conversations/messages/ack`) */
	conversationsMessagesAck: (body: PosttuPaths["POST /api/v1/fansly/conversations/messages/ack"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/messages/ack"]["response"]>;
	/** List Fansly conversations (`GET /api/v1/fansly/conversations/messages`) */
	conversationsMessagesGet: (query: PosttuPaths["GET /api/v1/fansly/conversations/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/conversations/messages"]["response"]>;
	/** List Fansly conversations (`POST /api/v1/fansly/conversations/messages`) */
	conversationsMessages: (body: PosttuPaths["POST /api/v1/fansly/conversations/messages"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/messages"]["response"]>;
	/** Get Fansly chat messages (`GET /api/v1/fansly/conversations/message`) */
	conversationsMessageGet: (query: PosttuPaths["GET /api/v1/fansly/conversations/message"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/conversations/message"]["response"]>;
	/** Get Fansly chat messages (`POST /api/v1/fansly/conversations/message`) */
	conversationsMessage: (body: PosttuPaths["POST /api/v1/fansly/conversations/message"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/message"]["response"]>;
	/** Announce typing in a Fansly chat (`POST /api/v1/fansly/conversations/typing`) */
	conversationsTyping: (body: PosttuPaths["POST /api/v1/fansly/conversations/typing"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/typing"]["response"]>;
	/** Send a Fansly direct message (`POST /api/v1/fansly/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/fansly/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/message/send"]["response"]>;
	/** Delete a Fansly message (`POST /api/v1/fansly/conversations/message/delete`) */
	conversationsMessageDelete: (body: PosttuPaths["POST /api/v1/fansly/conversations/message/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/message/delete"]["response"]>;
	/** Get Fansly messages in batch (`POST /api/v1/fansly/conversations/messages/batch`) */
	conversationsMessagesBatch: (body: PosttuPaths["POST /api/v1/fansly/conversations/messages/batch"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/messages/batch"]["response"]>;
	/** Like a Fansly message (`POST /api/v1/fansly/conversations/message/like`) */
	conversationsMessageLike: (body: PosttuPaths["POST /api/v1/fansly/conversations/message/like"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/message/like"]["response"]>;
	/** Unlike a Fansly message (`POST /api/v1/fansly/conversations/message/unlike`) */
	conversationsMessageUnlike: (body: PosttuPaths["POST /api/v1/fansly/conversations/message/unlike"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/message/unlike"]["response"]>;
	/** Announce typing in a Fansly group (`POST /api/v1/fansly/conversations/typing/announce`) */
	conversationsTypingAnnounce: (body: PosttuPaths["POST /api/v1/fansly/conversations/typing/announce"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/conversations/typing/announce"]["response"]>;
	/** List scheduled Fansly broadcasts (`GET /api/v1/fansly/broadcasts`) */
	broadcasts: (query: PosttuPaths["GET /api/v1/fansly/broadcasts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/broadcasts"]["response"]>;
	/** List scheduled Fansly broadcasts (`POST /api/v1/fansly/broadcasts/list`) */
	broadcastsList: (body: PosttuPaths["POST /api/v1/fansly/broadcasts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/broadcasts/list"]["response"]>;
	/** Edit a scheduled Fansly broadcast (`POST /api/v1/fansly/broadcasts/update`) */
	broadcastsUpdate: (body: PosttuPaths["POST /api/v1/fansly/broadcasts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/broadcasts/update"]["response"]>;
	/** Cancel a scheduled Fansly broadcast (`POST /api/v1/fansly/broadcasts/cancel`) */
	broadcastsCancel: (body: PosttuPaths["POST /api/v1/fansly/broadcasts/cancel"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/broadcasts/cancel"]["response"]>;
	/** List Fansly subscribers (`GET /api/v1/fansly/subscribers`) */
	subscribersGet: (query: PosttuPaths["GET /api/v1/fansly/subscribers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/subscribers"]["response"]>;
	/** List Fansly subscribers (`POST /api/v1/fansly/subscribers`) */
	subscribers: (body: PosttuPaths["POST /api/v1/fansly/subscribers"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscribers"]["response"]>;
	/** Get Fansly subscriber details (`GET /api/v1/fansly/subscribers/details`) */
	subscribersDetailsGet: (query: PosttuPaths["GET /api/v1/fansly/subscribers/details"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/subscribers/details"]["response"]>;
	/** Get Fansly subscriber details (`POST /api/v1/fansly/subscribers/details`) */
	subscribersDetails: (body: PosttuPaths["POST /api/v1/fansly/subscribers/details"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscribers/details"]["response"]>;
	/** Update a Fansly subscriber (`POST /api/v1/fansly/subscribers/update`) */
	subscribersUpdate: (body: PosttuPaths["POST /api/v1/fansly/subscribers/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscribers/update"]["response"]>;
	/** Create a Fansly subscriber note (`POST /api/v1/fansly/fans/notes/create`) */
	fansNotesCreate: (body: PosttuPaths["POST /api/v1/fansly/fans/notes/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/notes/create"]["response"]>;
	/** Delete a Fansly subscriber note (`POST /api/v1/fansly/fans/notes/delete`) */
	fansNotesDelete: (body: PosttuPaths["POST /api/v1/fansly/fans/notes/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/notes/delete"]["response"]>;
	/** List Fansly subscriptions (`GET /api/v1/fansly/subscriptions/active`) */
	subscriptionsActiveGet: (query: PosttuPaths["GET /api/v1/fansly/subscriptions/active"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/subscriptions/active"]["response"]>;
	/** List Fansly subscriptions (`POST /api/v1/fansly/subscriptions/active`) */
	subscriptionsActive: (body: PosttuPaths["POST /api/v1/fansly/subscriptions/active"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscriptions/active"]["response"]>;
	/** List Fansly subscription tiers (`GET /api/v1/fansly/subscriptions/tiers`) */
	subscriptionsTiersGet: (query: PosttuPaths["GET /api/v1/fansly/subscriptions/tiers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/subscriptions/tiers"]["response"]>;
	/** List Fansly subscription tiers (`POST /api/v1/fansly/subscriptions/tiers`) */
	subscriptionsTiers: (body: PosttuPaths["POST /api/v1/fansly/subscriptions/tiers"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscriptions/tiers"]["response"]>;
	/** Create a Fansly subscription tier (`POST /api/v1/fansly/subscriptions/tiers/create`) */
	subscriptionsTiersCreate: (body: PosttuPaths["POST /api/v1/fansly/subscriptions/tiers/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscriptions/tiers/create"]["response"]>;
	/** Edit a Fansly subscription tier (`POST /api/v1/fansly/subscriptions/tiers/edit`) */
	subscriptionsTiersEdit: (body: PosttuPaths["POST /api/v1/fansly/subscriptions/tiers/edit"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscriptions/tiers/edit"]["response"]>;
	/** Delete a Fansly subscription tier (`POST /api/v1/fansly/subscriptions/tiers/delete`) */
	subscriptionsTiersDelete: (body: PosttuPaths["POST /api/v1/fansly/subscriptions/tiers/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/subscriptions/tiers/delete"]["response"]>;
	/** Get the Fansly wallet (`GET /api/v1/fansly/wallet`) */
	walletGet: (query: PosttuPaths["GET /api/v1/fansly/wallet"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/wallet"]["response"]>;
	/** Get the Fansly wallet (`POST /api/v1/fansly/wallet`) */
	wallet: (body: PosttuPaths["POST /api/v1/fansly/wallet"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/wallet"]["response"]>;
	/** List Fansly wallets (`GET /api/v1/fansly/wallet/list`) */
	walletListGet: (query: PosttuPaths["GET /api/v1/fansly/wallet/list"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/wallet/list"]["response"]>;
	/** List Fansly wallets (`POST /api/v1/fansly/wallet/list`) */
	walletList: (body: PosttuPaths["POST /api/v1/fansly/wallet/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/wallet/list"]["response"]>;
	/** List Fansly wallet transactions (`GET /api/v1/fansly/wallet/transactions`) */
	walletTransactionsGet: (query: PosttuPaths["GET /api/v1/fansly/wallet/transactions"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/wallet/transactions"]["response"]>;
	/** List Fansly wallet transactions (`POST /api/v1/fansly/wallet/transactions`) */
	walletTransactions: (body: PosttuPaths["POST /api/v1/fansly/wallet/transactions"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/wallet/transactions"]["response"]>;
	/** Get Fansly earnings summary (`GET /api/v1/fansly/earnings/summary`) */
	earningsSummaryGet: (query: PosttuPaths["GET /api/v1/fansly/earnings/summary"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/earnings/summary"]["response"]>;
	/** Get Fansly earnings summary (`POST /api/v1/fansly/earnings/summary`) */
	earningsSummary: (body: PosttuPaths["POST /api/v1/fansly/earnings/summary"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/earnings/summary"]["response"]>;
	/** List Fansly earnings transactions (`GET /api/v1/fansly/earnings/transactions`) */
	earningsTransactionsGet: (query: PosttuPaths["GET /api/v1/fansly/earnings/transactions"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/earnings/transactions"]["response"]>;
	/** List Fansly earnings transactions (`POST /api/v1/fansly/earnings/transactions`) */
	earningsTransactions: (body: PosttuPaths["POST /api/v1/fansly/earnings/transactions"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/earnings/transactions"]["response"]>;
	/** Get Fansly earnings stats (`GET /api/v1/fansly/earnings/stats`) */
	earningsStatsGet: (query: PosttuPaths["GET /api/v1/fansly/earnings/stats"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/earnings/stats"]["response"]>;
	/** Get Fansly earnings stats (`POST /api/v1/fansly/earnings/stats`) */
	earningsStats: (body: PosttuPaths["POST /api/v1/fansly/earnings/stats"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/earnings/stats"]["response"]>;
	/** Get Fansly monthly earnings stats (`GET /api/v1/fansly/earnings/stats/monthly`) */
	earningsStatsMonthlyGet: (query: PosttuPaths["GET /api/v1/fansly/earnings/stats/monthly"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/earnings/stats/monthly"]["response"]>;
	/** Get Fansly monthly earnings stats (`POST /api/v1/fansly/earnings/stats/monthly`) */
	earningsStatsMonthly: (body: PosttuPaths["POST /api/v1/fansly/earnings/stats/monthly"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/earnings/stats/monthly"]["response"]>;
	/** Query Fansly analytics (`POST /api/v1/fansly/analytics`) */
	analytics: (body: PosttuPaths["POST /api/v1/fansly/analytics"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/analytics"]["response"]>;
	/** Get Fansly media offer stats (`GET /api/v1/fansly/analytics/media-offer`) */
	analyticsMediaOfferGet: (query: PosttuPaths["GET /api/v1/fansly/analytics/media-offer"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/analytics/media-offer"]["response"]>;
	/** Get Fansly media offer stats (`POST /api/v1/fansly/analytics/media-offer`) */
	analyticsMediaOffer: (body: PosttuPaths["POST /api/v1/fansly/analytics/media-offer"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/analytics/media-offer"]["response"]>;
	/** Get Fansly media offer stats (new) (`GET /api/v1/fansly/analytics/media-offer/new`) */
	analyticsMediaOfferNewGet: (query: PosttuPaths["GET /api/v1/fansly/analytics/media-offer/new"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/analytics/media-offer/new"]["response"]>;
	/** Get Fansly media offer stats (new) (`POST /api/v1/fansly/analytics/media-offer/new`) */
	analyticsMediaOfferNew: (body: PosttuPaths["POST /api/v1/fansly/analytics/media-offer/new"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/analytics/media-offer/new"]["response"]>;
	/** Get Fansly broadcast stats (`GET /api/v1/fansly/analytics/broadcast`) */
	analyticsBroadcastGet: (query: PosttuPaths["GET /api/v1/fansly/analytics/broadcast"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/analytics/broadcast"]["response"]>;
	/** Get Fansly broadcast stats (`POST /api/v1/fansly/analytics/broadcast`) */
	analyticsBroadcast: (body: PosttuPaths["POST /api/v1/fansly/analytics/broadcast"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/analytics/broadcast"]["response"]>;
	/** Get deleted Fansly broadcast stats (`GET /api/v1/fansly/analytics/broadcast/deleted`) */
	analyticsBroadcastDeletedGet: (query: PosttuPaths["GET /api/v1/fansly/analytics/broadcast/deleted"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/analytics/broadcast/deleted"]["response"]>;
	/** Get deleted Fansly broadcast stats (`POST /api/v1/fansly/analytics/broadcast/deleted`) */
	analyticsBroadcastDeleted: (body: PosttuPaths["POST /api/v1/fansly/analytics/broadcast/deleted"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/analytics/broadcast/deleted"]["response"]>;
	/** Get Fansly creator media detail stats (`GET /api/v1/fansly/analytics/media/detail`) */
	analyticsMediaDetailGet: (query: PosttuPaths["GET /api/v1/fansly/analytics/media/detail"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/analytics/media/detail"]["response"]>;
	/** Get Fansly creator media detail stats (`POST /api/v1/fansly/analytics/media/detail`) */
	analyticsMediaDetail: (body: PosttuPaths["POST /api/v1/fansly/analytics/media/detail"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/analytics/media/detail"]["response"]>;
	/** Get Fansly creator top media stats (`GET /api/v1/fansly/analytics/media/top`) */
	analyticsMediaTopGet: (query: PosttuPaths["GET /api/v1/fansly/analytics/media/top"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/analytics/media/top"]["response"]>;
	/** Get Fansly creator top media stats (`POST /api/v1/fansly/analytics/media/top`) */
	analyticsMediaTop: (body: PosttuPaths["POST /api/v1/fansly/analytics/media/top"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/analytics/media/top"]["response"]>;
	/** List Fansly account lists (`GET /api/v1/fansly/lists`) */
	listsGet: (query: PosttuPaths["GET /api/v1/fansly/lists"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fansly/lists"]["response"]>;
	/** List Fansly account lists (`POST /api/v1/fansly/lists`) */
	lists: (body: PosttuPaths["POST /api/v1/fansly/lists"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/lists"]["response"]>;
	/** Create a Fansly list (`POST /api/v1/fansly/lists/create`) */
	listsCreate: (body: PosttuPaths["POST /api/v1/fansly/lists/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/lists/create"]["response"]>;
	/** Search Fansly users (`POST /api/v1/fansly/fans/search`) */
	fansSearch: (body: PosttuPaths["POST /api/v1/fansly/fans/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/search"]["response"]>;
	/** Search Fansly users in account interactions (`POST /api/v1/fansly/fans/search/account`) */
	fansSearchAccount: (body: PosttuPaths["POST /api/v1/fansly/fans/search/account"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fansly/fans/search/account"]["response"]>;
}

export interface FanvueNamespace {
	/** Get the authenticated Fanvue creator profile (`GET /api/v1/fanvue/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/fanvue/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/account/me"]["response"]>;
	/** Get the authenticated Fanvue creator profile (`POST /api/v1/fanvue/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/fanvue/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/account/me"]["response"]>;
	/** Get a Fanvue account overview (`GET /api/v1/fanvue/account/overview`) */
	accountOverviewGet: (query: PosttuPaths["GET /api/v1/fanvue/account/overview"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/account/overview"]["response"]>;
	/** Get a Fanvue account overview (`POST /api/v1/fanvue/account/overview`) */
	accountOverview: (body: PosttuPaths["POST /api/v1/fanvue/account/overview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/account/overview"]["response"]>;
	/** Get the Fanvue account record (`GET /api/v1/fanvue/account`) */
	accountGet: (query: PosttuPaths["GET /api/v1/fanvue/account"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/account"]["response"]>;
	/** Get the Fanvue account record (`POST /api/v1/fanvue/account`) */
	account: (body: PosttuPaths["POST /api/v1/fanvue/account"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/account"]["response"]>;
	/** Get Fanvue account health (`GET /api/v1/fanvue/account/health`) */
	accountHealthGet: (query: PosttuPaths["GET /api/v1/fanvue/account/health"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/account/health"]["response"]>;
	/** Get Fanvue account health (`POST /api/v1/fanvue/account/health`) */
	accountHealth: (body: PosttuPaths["POST /api/v1/fanvue/account/health"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/account/health"]["response"]>;
	/** List Fanvue account warnings (`GET /api/v1/fanvue/account/warnings`) */
	accountWarningsGet: (query: PosttuPaths["GET /api/v1/fanvue/account/warnings"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/account/warnings"]["response"]>;
	/** List Fanvue account warnings (`POST /api/v1/fanvue/account/warnings`) */
	accountWarnings: (body: PosttuPaths["POST /api/v1/fanvue/account/warnings"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/account/warnings"]["response"]>;
	/** List flagged Fanvue media (`GET /api/v1/fanvue/account/media/flagged`) */
	accountMediaFlaggedGet: (query: PosttuPaths["GET /api/v1/fanvue/account/media/flagged"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/account/media/flagged"]["response"]>;
	/** List flagged Fanvue media (`POST /api/v1/fanvue/account/media/flagged`) */
	accountMediaFlagged: (body: PosttuPaths["POST /api/v1/fanvue/account/media/flagged"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/account/media/flagged"]["response"]>;
	/** Block a Fanvue user (`POST /api/v1/fanvue/fans/block`) */
	fansBlock: (body: PosttuPaths["POST /api/v1/fanvue/fans/block"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/block"]["response"]>;
	/** Unblock a Fanvue user (`POST /api/v1/fanvue/fans/unblock`) */
	fansUnblock: (body: PosttuPaths["POST /api/v1/fanvue/fans/unblock"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/unblock"]["response"]>;
	/** Mute a Fanvue user (`POST /api/v1/fanvue/fans/mute`) */
	fansMute: (body: PosttuPaths["POST /api/v1/fanvue/fans/mute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/mute"]["response"]>;
	/** Unmute a Fanvue user (`POST /api/v1/fanvue/fans/unmute`) */
	fansUnmute: (body: PosttuPaths["POST /api/v1/fanvue/fans/unmute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/unmute"]["response"]>;
	/** Update the Fanvue subscription price (`POST /api/v1/fanvue/subscriptions/price`) */
	subscriptionsPrice: (body: PosttuPaths["POST /api/v1/fanvue/subscriptions/price"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/subscriptions/price"]["response"]>;
	/** Get unread Fanvue counts (`GET /api/v1/fanvue/conversations/unread-count`) */
	conversationsUnreadCountGet: (query: PosttuPaths["GET /api/v1/fanvue/conversations/unread-count"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/conversations/unread-count"]["response"]>;
	/** Get unread Fanvue counts (`POST /api/v1/fanvue/conversations/unread-count`) */
	conversationsUnreadCount: (body: PosttuPaths["POST /api/v1/fanvue/conversations/unread-count"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/unread-count"]["response"]>;
	/** List Fanvue notifications (`GET /api/v1/fanvue/account/notifications`) */
	accountNotificationsGet: (query: PosttuPaths["GET /api/v1/fanvue/account/notifications"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/account/notifications"]["response"]>;
	/** List Fanvue notifications (`POST /api/v1/fanvue/account/notifications`) */
	accountNotifications: (body: PosttuPaths["POST /api/v1/fanvue/account/notifications"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/account/notifications"]["response"]>;
	/** List Fanvue subscribers (`GET /api/v1/fanvue/subscribers`) */
	subscribersQuery: (query: PosttuPaths["GET /api/v1/fanvue/subscribers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/subscribers"]["response"]>;
	/** List Fanvue subscribers (`POST /api/v1/fanvue/subscribers`) */
	subscribers: (body: PosttuPaths["POST /api/v1/fanvue/subscribers"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/subscribers"]["response"]>;
	/** Get a Fanvue subscriber (`GET /api/v1/fanvue/subscribers/item`) */
	subscribersItem: (query: PosttuPaths["GET /api/v1/fanvue/subscribers/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/subscribers/item"]["response"]>;
	/** Get a Fanvue subscriber (`POST /api/v1/fanvue/subscribers/get`) */
	subscribersGet: (body: PosttuPaths["POST /api/v1/fanvue/subscribers/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/subscribers/get"]["response"]>;
	/** List Fanvue followers (`GET /api/v1/fanvue/followers`) */
	followersGet: (query: PosttuPaths["GET /api/v1/fanvue/followers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/followers"]["response"]>;
	/** List Fanvue followers (`POST /api/v1/fanvue/followers`) */
	followers: (body: PosttuPaths["POST /api/v1/fanvue/followers"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/followers"]["response"]>;
	/** User subscribers online (`GET /api/v1/fanvue/subscribers/online`) */
	subscribersOnlineGet: (query: PosttuPaths["GET /api/v1/fanvue/subscribers/online"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/subscribers/online"]["response"]>;
	/** User subscribers online (`POST /api/v1/fanvue/subscribers/online`) */
	subscribersOnline: (body: PosttuPaths["POST /api/v1/fanvue/subscribers/online"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/subscribers/online"]["response"]>;
	/** User blocked (`GET /api/v1/fanvue/fans/blocked`) */
	fansBlockedGet: (query: PosttuPaths["GET /api/v1/fanvue/fans/blocked"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/fans/blocked"]["response"]>;
	/** User blocked (`POST /api/v1/fanvue/fans/blocked`) */
	fansBlocked: (body: PosttuPaths["POST /api/v1/fanvue/fans/blocked"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/blocked"]["response"]>;
	/** Create a Fanvue post (`POST /api/v1/fanvue/posts/create`) */
	postsCreate: (body: PosttuPaths["POST /api/v1/fanvue/posts/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/create"]["response"]>;
	/** Comment on a Fanvue post (`POST /api/v1/fanvue/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/fanvue/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/comments/create"]["response"]>;
	/** Delete a Fanvue post comment (`POST /api/v1/fanvue/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/fanvue/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/comments/delete"]["response"]>;
	/** List Fanvue posts (`GET /api/v1/fanvue/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/fanvue/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/posts"]["response"]>;
	/** List Fanvue posts (`POST /api/v1/fanvue/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/fanvue/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/list"]["response"]>;
	/** Posts get (`GET /api/v1/fanvue/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/fanvue/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/posts/item"]["response"]>;
	/** Posts get (`POST /api/v1/fanvue/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/fanvue/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/get"]["response"]>;
	/** Posts delete (`POST /api/v1/fanvue/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/fanvue/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/delete"]["response"]>;
	/** Posts update (`POST /api/v1/fanvue/posts/update`) */
	postsUpdate: (body: PosttuPaths["POST /api/v1/fanvue/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/update"]["response"]>;
	/** Posts pin (`POST /api/v1/fanvue/posts/pin`) */
	postsPin: (body: PosttuPaths["POST /api/v1/fanvue/posts/pin"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/pin"]["response"]>;
	/** Posts unpin (`POST /api/v1/fanvue/posts/unpin`) */
	postsUnpin: (body: PosttuPaths["POST /api/v1/fanvue/posts/unpin"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/unpin"]["response"]>;
	/** Posts repost (`POST /api/v1/fanvue/posts/repost`) */
	postsRepost: (body: PosttuPaths["POST /api/v1/fanvue/posts/repost"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/repost"]["response"]>;
	/** Posts comments (`GET /api/v1/fanvue/posts/comments`) */
	postsCommentsGet: (query: PosttuPaths["GET /api/v1/fanvue/posts/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/posts/comments"]["response"]>;
	/** Posts comments (`POST /api/v1/fanvue/posts/comments`) */
	postsComments: (body: PosttuPaths["POST /api/v1/fanvue/posts/comments"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/comments"]["response"]>;
	/** Posts likes (`GET /api/v1/fanvue/posts/likes`) */
	postsLikesGet: (query: PosttuPaths["GET /api/v1/fanvue/posts/likes"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/posts/likes"]["response"]>;
	/** Posts likes (`POST /api/v1/fanvue/posts/likes`) */
	postsLikes: (body: PosttuPaths["POST /api/v1/fanvue/posts/likes"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/likes"]["response"]>;
	/** Posts tips (`GET /api/v1/fanvue/posts/tips`) */
	postsTipsGet: (query: PosttuPaths["GET /api/v1/fanvue/posts/tips"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/posts/tips"]["response"]>;
	/** Posts tips (`POST /api/v1/fanvue/posts/tips`) */
	postsTips: (body: PosttuPaths["POST /api/v1/fanvue/posts/tips"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/posts/tips"]["response"]>;
	/** List Fanvue chats (`GET /api/v1/fanvue/conversations`) */
	conversations: (query: PosttuPaths["GET /api/v1/fanvue/conversations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/conversations"]["response"]>;
	/** List Fanvue chats (`POST /api/v1/fanvue/conversations/list`) */
	conversationsList: (body: PosttuPaths["POST /api/v1/fanvue/conversations/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/list"]["response"]>;
	/** List Fanvue chat messages (`GET /api/v1/fanvue/conversations/messages`) */
	conversationsMessagesGet: (query: PosttuPaths["GET /api/v1/fanvue/conversations/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/conversations/messages"]["response"]>;
	/** List Fanvue chat messages (`POST /api/v1/fanvue/conversations/messages`) */
	conversationsMessages: (body: PosttuPaths["POST /api/v1/fanvue/conversations/messages"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/messages"]["response"]>;
	/** Send a Fanvue direct message (`POST /api/v1/fanvue/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/fanvue/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/message/send"]["response"]>;
	/** Mark a Fanvue chat as read (`POST /api/v1/fanvue/conversations/read`) */
	conversationsRead: (body: PosttuPaths["POST /api/v1/fanvue/conversations/read"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/read"]["response"]>;
	/** Mark a Fanvue chat as unread (`POST /api/v1/fanvue/conversations/unread`) */
	conversationsUnread: (body: PosttuPaths["POST /api/v1/fanvue/conversations/unread"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/unread"]["response"]>;
	/** Create a Fanvue chat (`POST /api/v1/fanvue/conversations/create`) */
	conversationsCreate: (body: PosttuPaths["POST /api/v1/fanvue/conversations/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/create"]["response"]>;
	/** Get a Fanvue chat (`GET /api/v1/fanvue/conversations/item`) */
	conversationsItem: (query: PosttuPaths["GET /api/v1/fanvue/conversations/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/conversations/item"]["response"]>;
	/** Get a Fanvue chat (`POST /api/v1/fanvue/conversations/get`) */
	conversationsGet: (body: PosttuPaths["POST /api/v1/fanvue/conversations/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/get"]["response"]>;
	/** Get a Fanvue chat message (`GET /api/v1/fanvue/conversations/message/item`) */
	conversationsMessageItem: (query: PosttuPaths["GET /api/v1/fanvue/conversations/message/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/conversations/message/item"]["response"]>;
	/** Get a Fanvue chat message (`POST /api/v1/fanvue/conversations/message/get`) */
	conversationsMessageGet: (body: PosttuPaths["POST /api/v1/fanvue/conversations/message/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/message/get"]["response"]>;
	/** Delete a Fanvue chat message (`POST /api/v1/fanvue/conversations/message/delete`) */
	conversationsMessageDelete: (body: PosttuPaths["POST /api/v1/fanvue/conversations/message/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/message/delete"]["response"]>;
	/** Batch-fetch Fanvue chat messages (`POST /api/v1/fanvue/conversations/messages/batch`) */
	conversationsMessagesBatch: (body: PosttuPaths["POST /api/v1/fanvue/conversations/messages/batch"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/messages/batch"]["response"]>;
	/** Get Fanvue chat message media (`GET /api/v1/fanvue/conversations/message/media`) */
	conversationsMessageMediaGet: (query: PosttuPaths["GET /api/v1/fanvue/conversations/message/media"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/conversations/message/media"]["response"]>;
	/** Get Fanvue chat message media (`POST /api/v1/fanvue/conversations/message/media`) */
	conversationsMessageMedia: (body: PosttuPaths["POST /api/v1/fanvue/conversations/message/media"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/message/media"]["response"]>;
	/** List Fanvue chat media (`GET /api/v1/fanvue/conversations/media`) */
	conversationsMediaGet: (query: PosttuPaths["GET /api/v1/fanvue/conversations/media"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/conversations/media"]["response"]>;
	/** List Fanvue chat media (`POST /api/v1/fanvue/conversations/media`) */
	conversationsMedia: (body: PosttuPaths["POST /api/v1/fanvue/conversations/media"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/media"]["response"]>;
	/** List Fanvue message statuses (`POST /api/v1/fanvue/conversations/messages/statuses`) */
	conversationsMessagesStatuses: (body: PosttuPaths["POST /api/v1/fanvue/conversations/messages/statuses"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/messages/statuses"]["response"]>;
	/** Send a Fanvue typing indicator (`POST /api/v1/fanvue/conversations/typing`) */
	conversationsTyping: (body: PosttuPaths["POST /api/v1/fanvue/conversations/typing"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/conversations/typing"]["response"]>;
	/** List Fanvue mass messages (`GET /api/v1/fanvue/broadcasts`) */
	broadcasts: (query: PosttuPaths["GET /api/v1/fanvue/broadcasts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/broadcasts"]["response"]>;
	/** List Fanvue mass messages (`POST /api/v1/fanvue/broadcasts/list`) */
	broadcastsList: (body: PosttuPaths["POST /api/v1/fanvue/broadcasts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/broadcasts/list"]["response"]>;
	/** Update a Fanvue mass message (`POST /api/v1/fanvue/broadcasts/update`) */
	broadcastsUpdate: (body: PosttuPaths["POST /api/v1/fanvue/broadcasts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/broadcasts/update"]["response"]>;
	/** Delete a Fanvue mass message (`POST /api/v1/fanvue/broadcasts/delete`) */
	broadcastsDelete: (body: PosttuPaths["POST /api/v1/fanvue/broadcasts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/broadcasts/delete"]["response"]>;
	/** List Fanvue earnings (`GET /api/v1/fanvue/earnings`) */
	earningsGet: (query: PosttuPaths["GET /api/v1/fanvue/earnings"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/earnings"]["response"]>;
	/** List Fanvue earnings (`POST /api/v1/fanvue/earnings`) */
	earnings: (body: PosttuPaths["POST /api/v1/fanvue/earnings"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/earnings"]["response"]>;
	/** Insights earnings percentile (`GET /api/v1/fanvue/earnings/percentile`) */
	earningsPercentileGet: (query: PosttuPaths["GET /api/v1/fanvue/earnings/percentile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/earnings/percentile"]["response"]>;
	/** Insights earnings percentile (`POST /api/v1/fanvue/earnings/percentile`) */
	earningsPercentile: (body: PosttuPaths["POST /api/v1/fanvue/earnings/percentile"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/earnings/percentile"]["response"]>;
	/** Insights fans bulk (`POST /api/v1/fanvue/fans/bulk`) */
	fansBulk: (body: PosttuPaths["POST /api/v1/fanvue/fans/bulk"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/bulk"]["response"]>;
	/** Insights fans batch (`POST /api/v1/fanvue/fans/batch`) */
	fansBatch: (body: PosttuPaths["POST /api/v1/fanvue/fans/batch"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/batch"]["response"]>;
	/** Insights fans profiles batch (`POST /api/v1/fanvue/fans/profiles/batch`) */
	fansProfilesBatch: (body: PosttuPaths["POST /api/v1/fanvue/fans/profiles/batch"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/profiles/batch"]["response"]>;
	/** Insights fans retention (`GET /api/v1/fanvue/fans/retention`) */
	fansRetentionGet: (query: PosttuPaths["GET /api/v1/fanvue/fans/retention"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/fans/retention"]["response"]>;
	/** Insights fans retention (`POST /api/v1/fanvue/fans/retention`) */
	fansRetention: (body: PosttuPaths["POST /api/v1/fanvue/fans/retention"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/retention"]["response"]>;
	/** List Fanvue spending (`GET /api/v1/fanvue/earnings/spending`) */
	earningsSpendingGet: (query: PosttuPaths["GET /api/v1/fanvue/earnings/spending"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/earnings/spending"]["response"]>;
	/** List Fanvue spending (`POST /api/v1/fanvue/earnings/spending`) */
	earningsSpending: (body: PosttuPaths["POST /api/v1/fanvue/earnings/spending"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/earnings/spending"]["response"]>;
	/** Insights subscribers (`GET /api/v1/fanvue/subscribers/insights`) */
	subscribersInsightsGet: (query: PosttuPaths["GET /api/v1/fanvue/subscribers/insights"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/subscribers/insights"]["response"]>;
	/** Insights subscribers (`POST /api/v1/fanvue/subscribers/insights`) */
	subscribersInsights: (body: PosttuPaths["POST /api/v1/fanvue/subscribers/insights"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/subscribers/insights"]["response"]>;
	/** List top Fanvue spenders (`GET /api/v1/fanvue/subscribers/top-spenders`) */
	subscribersTopSpendersGet: (query: PosttuPaths["GET /api/v1/fanvue/subscribers/top-spenders"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/subscribers/top-spenders"]["response"]>;
	/** List top Fanvue spenders (`POST /api/v1/fanvue/subscribers/top-spenders`) */
	subscribersTopSpenders: (body: PosttuPaths["POST /api/v1/fanvue/subscribers/top-spenders"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/subscribers/top-spenders"]["response"]>;
	/** Insights subscribers unsubscribe reasons (`GET /api/v1/fanvue/subscribers/unsubscribe-reasons`) */
	subscribersUnsubscribeReasonsGet: (query: PosttuPaths["GET /api/v1/fanvue/subscribers/unsubscribe-reasons"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/subscribers/unsubscribe-reasons"]["response"]>;
	/** Insights subscribers unsubscribe reasons (`POST /api/v1/fanvue/subscribers/unsubscribe-reasons`) */
	subscribersUnsubscribeReasons: (body: PosttuPaths["POST /api/v1/fanvue/subscribers/unsubscribe-reasons"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/subscribers/unsubscribe-reasons"]["response"]>;
	/** Get a Fanvue earnings summary (`GET /api/v1/fanvue/earnings/summary`) */
	earningsSummaryGet: (query: PosttuPaths["GET /api/v1/fanvue/earnings/summary"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/earnings/summary"]["response"]>;
	/** Get a Fanvue earnings summary (`POST /api/v1/fanvue/earnings/summary`) */
	earningsSummary: (body: PosttuPaths["POST /api/v1/fanvue/earnings/summary"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/earnings/summary"]["response"]>;
	/** Get insights for one Fanvue fan (`GET /api/v1/fanvue/fans/insights`) */
	fansInsightsGet: (query: PosttuPaths["GET /api/v1/fanvue/fans/insights"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/fans/insights"]["response"]>;
	/** Get insights for one Fanvue fan (`POST /api/v1/fanvue/fans/insights`) */
	fansInsights: (body: PosttuPaths["POST /api/v1/fanvue/fans/insights"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/fans/insights"]["response"]>;
	/** Tools template create (`POST /api/v1/fanvue/templates/create`) */
	templatesCreate: (body: PosttuPaths["POST /api/v1/fanvue/templates/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/templates/create"]["response"]>;
	/** Tools template get (`GET /api/v1/fanvue/templates/item`) */
	templatesItem: (query: PosttuPaths["GET /api/v1/fanvue/templates/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/templates/item"]["response"]>;
	/** Tools template get (`POST /api/v1/fanvue/templates/get`) */
	templatesGet: (body: PosttuPaths["POST /api/v1/fanvue/templates/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/templates/get"]["response"]>;
	/** Tools template list (`GET /api/v1/fanvue/templates`) */
	templates: (query: PosttuPaths["GET /api/v1/fanvue/templates"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/templates"]["response"]>;
	/** Tools template list (`POST /api/v1/fanvue/templates/list`) */
	templatesList: (body: PosttuPaths["POST /api/v1/fanvue/templates/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/templates/list"]["response"]>;
	/** Tools template delete (`POST /api/v1/fanvue/templates/delete`) */
	templatesDelete: (body: PosttuPaths["POST /api/v1/fanvue/templates/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/templates/delete"]["response"]>;
	/** Tools template folders (`GET /api/v1/fanvue/templates/folders`) */
	templatesFoldersGet: (query: PosttuPaths["GET /api/v1/fanvue/templates/folders"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/templates/folders"]["response"]>;
	/** Tools template folders (`POST /api/v1/fanvue/templates/folders`) */
	templatesFolders: (body: PosttuPaths["POST /api/v1/fanvue/templates/folders"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/templates/folders"]["response"]>;
	/** Tools automations (`GET /api/v1/fanvue/automations`) */
	automationsGet: (query: PosttuPaths["GET /api/v1/fanvue/automations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/automations"]["response"]>;
	/** Tools automations (`POST /api/v1/fanvue/automations`) */
	automations: (body: PosttuPaths["POST /api/v1/fanvue/automations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/automations"]["response"]>;
	/** Tools automations upsert (`POST /api/v1/fanvue/automations/upsert`) */
	automationsUpsert: (body: PosttuPaths["POST /api/v1/fanvue/automations/upsert"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/automations/upsert"]["response"]>;
	/** Tools automations delete (`POST /api/v1/fanvue/automations/delete`) */
	automationsDelete: (body: PosttuPaths["POST /api/v1/fanvue/automations/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/automations/delete"]["response"]>;
	/** Tools lists create (`POST /api/v1/fanvue/lists/create`) */
	listsCreate: (body: PosttuPaths["POST /api/v1/fanvue/lists/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/create"]["response"]>;
	/** Tools lists (`GET /api/v1/fanvue/lists`) */
	listsGet: (query: PosttuPaths["GET /api/v1/fanvue/lists"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/lists"]["response"]>;
	/** Tools lists (`POST /api/v1/fanvue/lists`) */
	lists: (body: PosttuPaths["POST /api/v1/fanvue/lists"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists"]["response"]>;
	/** Tools lists update (`POST /api/v1/fanvue/lists/update`) */
	listsUpdate: (body: PosttuPaths["POST /api/v1/fanvue/lists/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/update"]["response"]>;
	/** Tools lists delete (`POST /api/v1/fanvue/lists/delete`) */
	listsDelete: (body: PosttuPaths["POST /api/v1/fanvue/lists/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/delete"]["response"]>;
	/** Tools lists members (`GET /api/v1/fanvue/lists/members`) */
	listsMembersGet: (query: PosttuPaths["GET /api/v1/fanvue/lists/members"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/lists/members"]["response"]>;
	/** Tools lists members (`POST /api/v1/fanvue/lists/members`) */
	listsMembers: (body: PosttuPaths["POST /api/v1/fanvue/lists/members"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/members"]["response"]>;
	/** Tools lists members add (`POST /api/v1/fanvue/lists/members/add`) */
	listsMembersAdd: (body: PosttuPaths["POST /api/v1/fanvue/lists/members/add"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/members/add"]["response"]>;
	/** Tools lists members remove (`POST /api/v1/fanvue/lists/members/remove`) */
	listsMembersRemove: (body: PosttuPaths["POST /api/v1/fanvue/lists/members/remove"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/members/remove"]["response"]>;
	/** Tools smart lists (`GET /api/v1/fanvue/lists/smart`) */
	listsSmartGet: (query: PosttuPaths["GET /api/v1/fanvue/lists/smart"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/lists/smart"]["response"]>;
	/** Tools smart lists (`POST /api/v1/fanvue/lists/smart`) */
	listsSmart: (body: PosttuPaths["POST /api/v1/fanvue/lists/smart"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/smart"]["response"]>;
	/** Tools smart lists members (`GET /api/v1/fanvue/lists/smart/members`) */
	listsSmartMembersGet: (query: PosttuPaths["GET /api/v1/fanvue/lists/smart/members"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/lists/smart/members"]["response"]>;
	/** Tools smart lists members (`POST /api/v1/fanvue/lists/smart/members`) */
	listsSmartMembers: (body: PosttuPaths["POST /api/v1/fanvue/lists/smart/members"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/lists/smart/members"]["response"]>;
	/** Get Fanvue media (`GET /api/v1/fanvue/media/item`) */
	mediaItem: (query: PosttuPaths["GET /api/v1/fanvue/media/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/media/item"]["response"]>;
	/** Get Fanvue media (`POST /api/v1/fanvue/media/get`) */
	mediaGet: (body: PosttuPaths["POST /api/v1/fanvue/media/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/get"]["response"]>;
	/** Media delete (`POST /api/v1/fanvue/media/delete`) */
	mediaDelete: (body: PosttuPaths["POST /api/v1/fanvue/media/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/delete"]["response"]>;
	/** Media update (`POST /api/v1/fanvue/media/update`) */
	mediaUpdate: (body: PosttuPaths["POST /api/v1/fanvue/media/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/update"]["response"]>;
	/** Check Fanvue media entitlement (`GET /api/v1/fanvue/media/entitled`) */
	mediaEntitledGet: (query: PosttuPaths["GET /api/v1/fanvue/media/entitled"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/media/entitled"]["response"]>;
	/** Check Fanvue media entitlement (`POST /api/v1/fanvue/media/entitled`) */
	mediaEntitled: (body: PosttuPaths["POST /api/v1/fanvue/media/entitled"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/entitled"]["response"]>;
	/** Media grant (`POST /api/v1/fanvue/media/grant`) */
	mediaGrant: (body: PosttuPaths["POST /api/v1/fanvue/media/grant"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/grant"]["response"]>;
	/** Media upload session create (`POST /api/v1/fanvue/media/upload-sessions/create`) */
	mediaUploadSessionsCreate: (body: PosttuPaths["POST /api/v1/fanvue/media/upload-sessions/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/upload-sessions/create"]["response"]>;
	/** Media upload session complete (`POST /api/v1/fanvue/media/upload-sessions/complete`) */
	mediaUploadSessionsComplete: (body: PosttuPaths["POST /api/v1/fanvue/media/upload-sessions/complete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/upload-sessions/complete"]["response"]>;
	/** Media upload session part url (`POST /api/v1/fanvue/media/upload-sessions/part-url`) */
	mediaUploadSessionsPartUrl: (body: PosttuPaths["POST /api/v1/fanvue/media/upload-sessions/part-url"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/upload-sessions/part-url"]["response"]>;
	/** Media links create (`POST /api/v1/fanvue/media/links/create`) */
	mediaLinksCreate: (body: PosttuPaths["POST /api/v1/fanvue/media/links/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/links/create"]["response"]>;
	/** Media links (`GET /api/v1/fanvue/media/links`) */
	mediaLinksGet: (query: PosttuPaths["GET /api/v1/fanvue/media/links"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/media/links"]["response"]>;
	/** Media links (`POST /api/v1/fanvue/media/links`) */
	mediaLinks: (body: PosttuPaths["POST /api/v1/fanvue/media/links"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/links"]["response"]>;
	/** Media links delete (`POST /api/v1/fanvue/media/links/delete`) */
	mediaLinksDelete: (body: PosttuPaths["POST /api/v1/fanvue/media/links/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/links/delete"]["response"]>;
	/** Media links purchase status (`GET /api/v1/fanvue/media/links/purchase-status`) */
	mediaLinksPurchaseStatusGet: (query: PosttuPaths["GET /api/v1/fanvue/media/links/purchase-status"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/media/links/purchase-status"]["response"]>;
	/** Media links purchase status (`POST /api/v1/fanvue/media/links/purchase-status`) */
	mediaLinksPurchaseStatus: (body: PosttuPaths["POST /api/v1/fanvue/media/links/purchase-status"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/media/links/purchase-status"]["response"]>;
	/** List Fanvue vault folders (`GET /api/v1/fanvue/vault`) */
	vaultGet: (query: PosttuPaths["GET /api/v1/fanvue/vault"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/vault"]["response"]>;
	/** List Fanvue vault folders (`POST /api/v1/fanvue/vault`) */
	vault: (body: PosttuPaths["POST /api/v1/fanvue/vault"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault"]["response"]>;
	/** List Fanvue vault folder media (`POST /api/v1/fanvue/vault/media`) */
	vaultMedia: (body: PosttuPaths["POST /api/v1/fanvue/vault/media"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/media"]["response"]>;
	/** Bulk-fetch Fanvue vault media (`POST /api/v1/fanvue/vault/media/bulk`) */
	vaultMediaBulk: (body: PosttuPaths["POST /api/v1/fanvue/vault/media/bulk"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/media/bulk"]["response"]>;
	/** Create a Fanvue vault folder (`POST /api/v1/fanvue/vault/folders/create`) */
	vaultFoldersCreate: (body: PosttuPaths["POST /api/v1/fanvue/vault/folders/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/folders/create"]["response"]>;
	/** Vault folder get (`POST /api/v1/fanvue/vault/folders/get`) */
	vaultFoldersGet: (body: PosttuPaths["POST /api/v1/fanvue/vault/folders/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/folders/get"]["response"]>;
	/** Vault folder rename (`POST /api/v1/fanvue/vault/folders/rename`) */
	vaultFoldersRename: (body: PosttuPaths["POST /api/v1/fanvue/vault/folders/rename"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/folders/rename"]["response"]>;
	/** Vault folder delete (`POST /api/v1/fanvue/vault/folders/delete`) */
	vaultFoldersDelete: (body: PosttuPaths["POST /api/v1/fanvue/vault/folders/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/folders/delete"]["response"]>;
	/** Vault folder media attach (`POST /api/v1/fanvue/vault/folders/media/attach`) */
	vaultFoldersMediaAttach: (body: PosttuPaths["POST /api/v1/fanvue/vault/folders/media/attach"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/folders/media/attach"]["response"]>;
	/** Vault folder media detach (`POST /api/v1/fanvue/vault/folders/media/detach`) */
	vaultFoldersMediaDetach: (body: PosttuPaths["POST /api/v1/fanvue/vault/folders/media/detach"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/folders/media/detach"]["response"]>;
	/** Vault folder media update (`POST /api/v1/fanvue/vault/folders/media/update`) */
	vaultFoldersMediaUpdate: (body: PosttuPaths["POST /api/v1/fanvue/vault/folders/media/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/vault/folders/media/update"]["response"]>;
	/** List Fanvue collections (`GET /api/v1/fanvue/collections`) */
	collectionsGet: (query: PosttuPaths["GET /api/v1/fanvue/collections"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/fanvue/collections"]["response"]>;
	/** List Fanvue collections (`POST /api/v1/fanvue/collections`) */
	collections: (body: PosttuPaths["POST /api/v1/fanvue/collections"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/collections"]["response"]>;
	/** Collections create (`POST /api/v1/fanvue/collections/create`) */
	collectionsCreate: (body: PosttuPaths["POST /api/v1/fanvue/collections/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/collections/create"]["response"]>;
	/** Collections rename (`POST /api/v1/fanvue/collections/rename`) */
	collectionsRename: (body: PosttuPaths["POST /api/v1/fanvue/collections/rename"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/collections/rename"]["response"]>;
	/** Collections delete (`POST /api/v1/fanvue/collections/delete`) */
	collectionsDelete: (body: PosttuPaths["POST /api/v1/fanvue/collections/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/fanvue/collections/delete"]["response"]>;
}

export interface TwitterNamespace {
	/** Get the authenticated X creator profile (`GET /api/v1/twitter/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/twitter/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/twitter/account/me"]["response"]>;
	/** Get the authenticated X creator profile (`POST /api/v1/twitter/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/twitter/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/account/me"]["response"]>;
	/** Look up an X user (`GET /api/v1/twitter/profile`) */
	profileGet: (query: PosttuPaths["GET /api/v1/twitter/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/twitter/profile"]["response"]>;
	/** Look up an X user (`POST /api/v1/twitter/profile`) */
	profile: (body: PosttuPaths["POST /api/v1/twitter/profile"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/profile"]["response"]>;
	/** List X DM conversations (`GET /api/v1/twitter/conversations`) */
	conversationsGet: (query: PosttuPaths["GET /api/v1/twitter/conversations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/twitter/conversations"]["response"]>;
	/** List X DM conversations (`POST /api/v1/twitter/conversations`) */
	conversations: (body: PosttuPaths["POST /api/v1/twitter/conversations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/conversations"]["response"]>;
	/** List X conversation messages (`GET /api/v1/twitter/conversations/messages`) */
	conversationsMessagesGet: (query: PosttuPaths["GET /api/v1/twitter/conversations/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/twitter/conversations/messages"]["response"]>;
	/** List X conversation messages (`POST /api/v1/twitter/conversations/messages`) */
	conversationsMessages: (body: PosttuPaths["POST /api/v1/twitter/conversations/messages"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/conversations/messages"]["response"]>;
	/** Send an X direct message (`POST /api/v1/twitter/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/twitter/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/conversations/message/send"]["response"]>;
	/** List X conversations with a user (`GET /api/v1/twitter/conversations/by-user`) */
	conversationsByUserGet: (query: PosttuPaths["GET /api/v1/twitter/conversations/by-user"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/twitter/conversations/by-user"]["response"]>;
	/** List X conversations with a user (`POST /api/v1/twitter/conversations/by-user`) */
	conversationsByUser: (body: PosttuPaths["POST /api/v1/twitter/conversations/by-user"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/conversations/by-user"]["response"]>;
	/** Get tweets (`GET /api/v1/twitter/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/twitter/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/twitter/posts/item"]["response"]>;
	/** Get tweets (`POST /api/v1/twitter/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/twitter/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/get"]["response"]>;
	/** List X posts (`GET /api/v1/twitter/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/twitter/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/twitter/posts"]["response"]>;
	/** List X posts (`POST /api/v1/twitter/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/twitter/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/list"]["response"]>;
	/** Delete X posts (`POST /api/v1/twitter/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/twitter/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/delete"]["response"]>;
	/** Reply to an X post (`POST /api/v1/twitter/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/twitter/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/comments/create"]["response"]>;
	/** Delete an X comment (`POST /api/v1/twitter/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/twitter/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/comments/delete"]["response"]>;
	/** Like an X post (`POST /api/v1/twitter/posts/like`) */
	postsLike: (body: PosttuPaths["POST /api/v1/twitter/posts/like"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/like"]["response"]>;
	/** Unlike an X post (`POST /api/v1/twitter/posts/unlike`) */
	postsUnlike: (body: PosttuPaths["POST /api/v1/twitter/posts/unlike"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/unlike"]["response"]>;
	/** Repost an X post (`POST /api/v1/twitter/posts/repost`) */
	postsRepost: (body: PosttuPaths["POST /api/v1/twitter/posts/repost"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/repost"]["response"]>;
	/** Unrepost an X post (`POST /api/v1/twitter/posts/unrepost`) */
	postsUnrepost: (body: PosttuPaths["POST /api/v1/twitter/posts/unrepost"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/twitter/posts/unrepost"]["response"]>;
}

export interface InstagramNamespace {
	/** Get the authenticated Instagram creator profile (`GET /api/v1/instagram/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/instagram/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/account/me"]["response"]>;
	/** Get the authenticated Instagram creator profile (`POST /api/v1/instagram/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/instagram/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/account/me"]["response"]>;
	/** List Instagram DM conversations (`GET /api/v1/instagram/conversations`) */
	conversationsGet: (query: PosttuPaths["GET /api/v1/instagram/conversations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/conversations"]["response"]>;
	/** List Instagram DM conversations (`POST /api/v1/instagram/conversations`) */
	conversations: (body: PosttuPaths["POST /api/v1/instagram/conversations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/conversations"]["response"]>;
	/** List Instagram conversation messages (`GET /api/v1/instagram/conversations/messages`) */
	conversationsMessagesGet: (query: PosttuPaths["GET /api/v1/instagram/conversations/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/conversations/messages"]["response"]>;
	/** List Instagram conversation messages (`POST /api/v1/instagram/conversations/messages`) */
	conversationsMessages: (body: PosttuPaths["POST /api/v1/instagram/conversations/messages"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/conversations/messages"]["response"]>;
	/** Send an Instagram DM (`POST /api/v1/instagram/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/instagram/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/conversations/message/send"]["response"]>;
	/** Query Instagram account analytics (`POST /api/v1/instagram/analytics`) */
	analytics: (body: PosttuPaths["POST /api/v1/instagram/analytics"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/analytics"]["response"]>;
	/** Get Instagram content performance metrics (`GET /api/v1/instagram/analytics/content`) */
	analyticsContentGet: (query: PosttuPaths["GET /api/v1/instagram/analytics/content"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/analytics/content"]["response"]>;
	/** Get Instagram content performance metrics (`POST /api/v1/instagram/analytics/content`) */
	analyticsContent: (body: PosttuPaths["POST /api/v1/instagram/analytics/content"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/analytics/content"]["response"]>;
	/** Get Instagram follower growth metrics (`GET /api/v1/instagram/analytics/follower-growth`) */
	analyticsFollowerGrowthGet: (query: PosttuPaths["GET /api/v1/instagram/analytics/follower-growth"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/analytics/follower-growth"]["response"]>;
	/** Get Instagram follower growth metrics (`POST /api/v1/instagram/analytics/follower-growth`) */
	analyticsFollowerGrowth: (body: PosttuPaths["POST /api/v1/instagram/analytics/follower-growth"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/analytics/follower-growth"]["response"]>;
	/** Get Instagram profile activity metrics (`GET /api/v1/instagram/analytics/profile-activity`) */
	analyticsProfileActivityGet: (query: PosttuPaths["GET /api/v1/instagram/analytics/profile-activity"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/analytics/profile-activity"]["response"]>;
	/** Get Instagram profile activity metrics (`POST /api/v1/instagram/analytics/profile-activity`) */
	analyticsProfileActivity: (body: PosttuPaths["POST /api/v1/instagram/analytics/profile-activity"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/analytics/profile-activity"]["response"]>;
	/** Get an Instagram post (`GET /api/v1/instagram/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/instagram/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/posts/item"]["response"]>;
	/** Get an Instagram post (`POST /api/v1/instagram/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/instagram/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/get"]["response"]>;
	/** List Instagram posts (`GET /api/v1/instagram/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/instagram/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/posts"]["response"]>;
	/** List Instagram posts (`POST /api/v1/instagram/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/instagram/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/list"]["response"]>;
	/** Create an Instagram comment (`POST /api/v1/instagram/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/instagram/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/comments/create"]["response"]>;
	/** Delete an Instagram comment (`POST /api/v1/instagram/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/instagram/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/comments/delete"]["response"]>;
	/** Hide an Instagram comment (`POST /api/v1/instagram/posts/comments/hide`) */
	postsCommentsHide: (body: PosttuPaths["POST /api/v1/instagram/posts/comments/hide"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/comments/hide"]["response"]>;
	/** Get an Instagram comment (`GET /api/v1/instagram/posts/comments/item`) */
	postsCommentsItem: (query: PosttuPaths["GET /api/v1/instagram/posts/comments/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/posts/comments/item"]["response"]>;
	/** Get an Instagram comment (`POST /api/v1/instagram/posts/comments/get`) */
	postsCommentsGet: (body: PosttuPaths["POST /api/v1/instagram/posts/comments/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/comments/get"]["response"]>;
	/** List Instagram comment replies (`GET /api/v1/instagram/posts/comments/replies`) */
	postsCommentsRepliesGet: (query: PosttuPaths["GET /api/v1/instagram/posts/comments/replies"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/posts/comments/replies"]["response"]>;
	/** List Instagram comment replies (`POST /api/v1/instagram/posts/comments/replies`) */
	postsCommentsReplies: (body: PosttuPaths["POST /api/v1/instagram/posts/comments/replies"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/comments/replies"]["response"]>;
	/** Get the Instagram publishing limit (`GET /api/v1/instagram/posts/publishing-limit`) */
	postsPublishingLimitGet: (query: PosttuPaths["GET /api/v1/instagram/posts/publishing-limit"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/posts/publishing-limit"]["response"]>;
	/** Get the Instagram publishing limit (`POST /api/v1/instagram/posts/publishing-limit`) */
	postsPublishingLimit: (body: PosttuPaths["POST /api/v1/instagram/posts/publishing-limit"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/publishing-limit"]["response"]>;
	/** Get Instagram post analytics (`GET /api/v1/instagram/posts/analytics`) */
	postsAnalyticsGet: (query: PosttuPaths["GET /api/v1/instagram/posts/analytics"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/posts/analytics"]["response"]>;
	/** Get Instagram post analytics (`POST /api/v1/instagram/posts/analytics`) */
	postsAnalytics: (body: PosttuPaths["POST /api/v1/instagram/posts/analytics"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/analytics"]["response"]>;
	/** Get raw Instagram media fields (`GET /api/v1/instagram/posts/media`) */
	postsMediaGet: (query: PosttuPaths["GET /api/v1/instagram/posts/media"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/instagram/posts/media"]["response"]>;
	/** Get raw Instagram media fields (`POST /api/v1/instagram/posts/media`) */
	postsMedia: (body: PosttuPaths["POST /api/v1/instagram/posts/media"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/media"]["response"]>;
	/** Get Instagram post metrics (`POST /api/v1/instagram/posts/metrics`) */
	postsMetrics: (body: PosttuPaths["POST /api/v1/instagram/posts/metrics"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/instagram/posts/metrics"]["response"]>;
}

export interface LinkedinNamespace {
	/** Get the authenticated LinkedIn member profile (`GET /api/v1/linkedin/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/linkedin/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/account/me"]["response"]>;
	/** Get the authenticated LinkedIn member profile (`POST /api/v1/linkedin/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/linkedin/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/account/me"]["response"]>;
	/** Get a LinkedIn profile page overview (`GET /api/v1/linkedin/account/overview`) */
	accountOverviewGet: (query: PosttuPaths["GET /api/v1/linkedin/account/overview"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/account/overview"]["response"]>;
	/** Get a LinkedIn profile page overview (`POST /api/v1/linkedin/account/overview`) */
	accountOverview: (body: PosttuPaths["POST /api/v1/linkedin/account/overview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/account/overview"]["response"]>;
	/** Get a LinkedIn post (`GET /api/v1/linkedin/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/linkedin/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/posts/item"]["response"]>;
	/** Get LinkedIn posts (`POST /api/v1/linkedin/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/linkedin/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/get"]["response"]>;
	/** List LinkedIn posts (`GET /api/v1/linkedin/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/linkedin/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/posts"]["response"]>;
	/** List LinkedIn posts (`POST /api/v1/linkedin/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/linkedin/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/list"]["response"]>;
	/** Delete LinkedIn posts (`POST /api/v1/linkedin/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/linkedin/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/delete"]["response"]>;
	/** Update a LinkedIn post (`POST /api/v1/linkedin/posts/update`) */
	postsUpdate: (body: PosttuPaths["POST /api/v1/linkedin/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/update"]["response"]>;
	/** Reshare a LinkedIn post (`POST /api/v1/linkedin/posts/reshare`) */
	postsReshare: (body: PosttuPaths["POST /api/v1/linkedin/posts/reshare"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/reshare"]["response"]>;
	/** Get LinkedIn post overview metrics (`GET /api/v1/linkedin/posts/overview`) */
	postsOverviewGet: (query: PosttuPaths["GET /api/v1/linkedin/posts/overview"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/posts/overview"]["response"]>;
	/** Get LinkedIn post overview metrics (`POST /api/v1/linkedin/posts/overview`) */
	postsOverview: (body: PosttuPaths["POST /api/v1/linkedin/posts/overview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/overview"]["response"]>;
	/** Create a LinkedIn comment (`POST /api/v1/linkedin/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/linkedin/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/comments/create"]["response"]>;
	/** Delete a LinkedIn comment (`POST /api/v1/linkedin/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/linkedin/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/comments/delete"]["response"]>;
	/** List LinkedIn post comments (`GET /api/v1/linkedin/posts/comments/item`) */
	postsCommentsItem: (query: PosttuPaths["GET /api/v1/linkedin/posts/comments/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/posts/comments/item"]["response"]>;
	/** List LinkedIn post comments (`POST /api/v1/linkedin/posts/comments/get`) */
	postsCommentsGet: (body: PosttuPaths["POST /api/v1/linkedin/posts/comments/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/comments/get"]["response"]>;
	/** List LinkedIn comment replies (`GET /api/v1/linkedin/posts/comments/replies`) */
	postsCommentsRepliesGet: (query: PosttuPaths["GET /api/v1/linkedin/posts/comments/replies"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/posts/comments/replies"]["response"]>;
	/** List LinkedIn comment replies (`POST /api/v1/linkedin/posts/comments/replies`) */
	postsCommentsReplies: (body: PosttuPaths["POST /api/v1/linkedin/posts/comments/replies"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/comments/replies"]["response"]>;
	/** Update a LinkedIn comment (`POST /api/v1/linkedin/posts/comments/update`) */
	postsCommentsUpdate: (body: PosttuPaths["POST /api/v1/linkedin/posts/comments/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/posts/comments/update"]["response"]>;
	/** Get LinkedIn media by URN (`POST /api/v1/linkedin/media/get`) */
	mediaGet: (body: PosttuPaths["POST /api/v1/linkedin/media/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/media/get"]["response"]>;
	/** Get LinkedIn organizations by URN (`POST /api/v1/linkedin/organizations/get`) */
	organizationsGet: (body: PosttuPaths["POST /api/v1/linkedin/organizations/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/organizations/get"]["response"]>;
	/** Find a LinkedIn organization by vanity name (`GET /api/v1/linkedin/organizations/find`) */
	organizationsFindGet: (query: PosttuPaths["GET /api/v1/linkedin/organizations/find"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/organizations/find"]["response"]>;
	/** Find a LinkedIn organization by vanity name (`POST /api/v1/linkedin/organizations/find`) */
	organizationsFind: (body: PosttuPaths["POST /api/v1/linkedin/organizations/find"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/organizations/find"]["response"]>;
	/** Find a LinkedIn organization by parent URN (`GET /api/v1/linkedin/organizations/find/parent`) */
	organizationsFindParentGet: (query: PosttuPaths["GET /api/v1/linkedin/organizations/find/parent"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/organizations/find/parent"]["response"]>;
	/** Find a LinkedIn organization by parent URN (`POST /api/v1/linkedin/organizations/find/parent`) */
	organizationsFindParent: (body: PosttuPaths["POST /api/v1/linkedin/organizations/find/parent"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/organizations/find/parent"]["response"]>;
	/** Get LinkedIn organization follower counts (`GET /api/v1/linkedin/organizations/followers/count`) */
	organizationsFollowersCountGet: (query: PosttuPaths["GET /api/v1/linkedin/organizations/followers/count"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/linkedin/organizations/followers/count"]["response"]>;
	/** Get LinkedIn organization follower counts (`POST /api/v1/linkedin/organizations/followers/count`) */
	organizationsFollowersCount: (body: PosttuPaths["POST /api/v1/linkedin/organizations/followers/count"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/organizations/followers/count"]["response"]>;
	/** Request a LinkedIn organization role (`POST /api/v1/linkedin/organizations/role/request`) */
	organizationsRoleRequest: (body: PosttuPaths["POST /api/v1/linkedin/organizations/role/request"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/linkedin/organizations/role/request"]["response"]>;
}

export interface TiktokNamespace {
	/** List TikTok videos using a track (`POST /api/v1/tiktok/music/videos`) */
	musicVideos: (body: PosttuPaths["POST /api/v1/tiktok/music/videos"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/music/videos"]["response"]>;
	/** Match a TikTok sound URL (`POST /api/v1/tiktok/music/resolve-url`) */
	musicResolveUrl: (body: PosttuPaths["POST /api/v1/tiktok/music/resolve-url"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/music/resolve-url"]["response"]>;
	/** Find a TikTok music track (`POST /api/v1/tiktok/music/details`) */
	musicDetails: (body: PosttuPaths["POST /api/v1/tiktok/music/details"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/music/details"]["response"]>;
	/** Search TikTok commercial music (`POST /api/v1/tiktok/music/search`) */
	musicSearch: (body: PosttuPaths["POST /api/v1/tiktok/music/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/music/search"]["response"]>;
	/** Browse trending TikTok music (`POST /api/v1/tiktok/music/trending`) */
	musicTrending: (body: PosttuPaths["POST /api/v1/tiktok/music/trending"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/music/trending"]["response"]>;
	/** Get the authenticated TikTok profile (`GET /api/v1/tiktok/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/tiktok/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/account/me"]["response"]>;
	/** Get the authenticated TikTok profile (`POST /api/v1/tiktok/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/tiktok/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/account/me"]["response"]>;
	/** List TikTok posts (`GET /api/v1/tiktok/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/tiktok/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/posts"]["response"]>;
	/** List TikTok posts (`POST /api/v1/tiktok/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/tiktok/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/posts/list"]["response"]>;
	/** List all TikTok posts (`POST /api/v1/tiktok/posts/list/all`) */
	postsListAll: (body: PosttuPaths["POST /api/v1/tiktok/posts/list/all"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/posts/list/all"]["response"]>;
	/** Delete TikTok posts (`POST /api/v1/tiktok/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/tiktok/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/posts/delete"]["response"]>;
	/** Create a TikTok comment (`POST /api/v1/tiktok/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/tiktok/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/posts/comments/create"]["response"]>;
	/** Delete a TikTok comment (`POST /api/v1/tiktok/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/tiktok/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/posts/comments/delete"]["response"]>;
	/** List TikTok video comments (`GET /api/v1/tiktok/posts/comments`) */
	postsComments: (query: PosttuPaths["GET /api/v1/tiktok/posts/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/posts/comments"]["response"]>;
	/** List TikTok video comments (`POST /api/v1/tiktok/posts/comments/list`) */
	postsCommentsList: (body: PosttuPaths["POST /api/v1/tiktok/posts/comments/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/posts/comments/list"]["response"]>;
	/** Get TikTok hashtag suggestions (`POST /api/v1/tiktok/hashtags/suggestions`) */
	hashtagsSuggestions: (body: PosttuPaths["POST /api/v1/tiktok/hashtags/suggestions"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/hashtags/suggestions"]["response"]>;
	/** List mentioned TikTok posts (`GET /api/v1/tiktok/mentions/posts`) */
	mentionsPostsGet: (query: PosttuPaths["GET /api/v1/tiktok/mentions/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/mentions/posts"]["response"]>;
	/** List mentioned TikTok posts (`POST /api/v1/tiktok/mentions/posts`) */
	mentionsPosts: (body: PosttuPaths["POST /api/v1/tiktok/mentions/posts"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/mentions/posts"]["response"]>;
	/** Get a mentioned TikTok post (`GET /api/v1/tiktok/mentions/post`) */
	mentionsPostGet: (query: PosttuPaths["GET /api/v1/tiktok/mentions/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/mentions/post"]["response"]>;
	/** Get a mentioned TikTok post (`POST /api/v1/tiktok/mentions/post`) */
	mentionsPost: (body: PosttuPaths["POST /api/v1/tiktok/mentions/post"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/mentions/post"]["response"]>;
	/** List TikTok mention keywords (`GET /api/v1/tiktok/mentions/keywords`) */
	mentionsKeywordsGet: (query: PosttuPaths["GET /api/v1/tiktok/mentions/keywords"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/mentions/keywords"]["response"]>;
	/** List TikTok mention keywords (`POST /api/v1/tiktok/mentions/keywords`) */
	mentionsKeywords: (body: PosttuPaths["POST /api/v1/tiktok/mentions/keywords"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/mentions/keywords"]["response"]>;
	/** List hashtag-mentioned TikTok posts (`GET /api/v1/tiktok/mentions/hashtags/posts`) */
	mentionsHashtagsPostsGet: (query: PosttuPaths["GET /api/v1/tiktok/mentions/hashtags/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/mentions/hashtags/posts"]["response"]>;
	/** List hashtag-mentioned TikTok posts (`POST /api/v1/tiktok/mentions/hashtags/posts`) */
	mentionsHashtagsPosts: (body: PosttuPaths["POST /api/v1/tiktok/mentions/hashtags/posts"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/mentions/hashtags/posts"]["response"]>;
	/** Validate TikTok hashtags (`GET /api/v1/tiktok/mentions/hashtags/valid`) */
	mentionsHashtagsValidGet: (query: PosttuPaths["GET /api/v1/tiktok/mentions/hashtags/valid"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/tiktok/mentions/hashtags/valid"]["response"]>;
	/** Validate TikTok hashtags (`POST /api/v1/tiktok/mentions/hashtags/valid`) */
	mentionsHashtagsValid: (body: PosttuPaths["POST /api/v1/tiktok/mentions/hashtags/valid"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/tiktok/mentions/hashtags/valid"]["response"]>;
}

export interface YoutubeNamespace {
	/** Get the authenticated YouTube channel profile (`GET /api/v1/youtube/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/youtube/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/youtube/account/me"]["response"]>;
	/** Get the authenticated YouTube channel profile (`POST /api/v1/youtube/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/youtube/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/account/me"]["response"]>;
	/** Get a YouTube video (`GET /api/v1/youtube/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/youtube/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/youtube/posts/item"]["response"]>;
	/** Get a YouTube video (`POST /api/v1/youtube/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/youtube/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/posts/get"]["response"]>;
	/** List YouTube videos (`GET /api/v1/youtube/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/youtube/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/youtube/posts"]["response"]>;
	/** List YouTube videos (`POST /api/v1/youtube/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/youtube/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/posts/list"]["response"]>;
	/** Delete YouTube videos (`POST /api/v1/youtube/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/youtube/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/posts/delete"]["response"]>;
	/** Create a YouTube comment (`POST /api/v1/youtube/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/youtube/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/posts/comments/create"]["response"]>;
	/** Delete a YouTube comment (`POST /api/v1/youtube/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/youtube/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/posts/comments/delete"]["response"]>;
	/** List YouTube comment threads (`GET /api/v1/youtube/posts/comments`) */
	postsComments: (query: PosttuPaths["GET /api/v1/youtube/posts/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/youtube/posts/comments"]["response"]>;
	/** List YouTube comment threads (`POST /api/v1/youtube/posts/comments/get`) */
	postsCommentsGet: (body: PosttuPaths["POST /api/v1/youtube/posts/comments/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/posts/comments/get"]["response"]>;
	/** Upload YouTube media (`POST /api/v1/youtube/media/upload`) */
	mediaUpload: (body: PosttuPaths["POST /api/v1/youtube/media/upload"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/youtube/media/upload"]["response"]>;
}

export interface ThreadsNamespace {
	/** Get the authenticated Threads creator profile (`GET /api/v1/threads/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/threads/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/threads/account/me"]["response"]>;
	/** Get the authenticated Threads creator profile (`POST /api/v1/threads/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/threads/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/account/me"]["response"]>;
	/** Look up a Threads profile (`GET /api/v1/threads/users/item`) */
	usersItem: (query: PosttuPaths["GET /api/v1/threads/users/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/threads/users/item"]["response"]>;
	/** Look up a Threads profile (`POST /api/v1/threads/users/get`) */
	usersGet: (body: PosttuPaths["POST /api/v1/threads/users/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/users/get"]["response"]>;
	/** Search Threads location pages (`POST /api/v1/threads/locations/search`) */
	locationsSearch: (body: PosttuPaths["POST /api/v1/threads/locations/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/locations/search"]["response"]>;
	/** Get a Threads post (`GET /api/v1/threads/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/threads/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/threads/posts/item"]["response"]>;
	/** Get Threads posts (`POST /api/v1/threads/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/threads/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/get"]["response"]>;
	/** List Threads posts (`GET /api/v1/threads/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/threads/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/threads/posts"]["response"]>;
	/** List Threads posts (`POST /api/v1/threads/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/threads/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/list"]["response"]>;
	/** Delete Threads posts (`POST /api/v1/threads/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/threads/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/delete"]["response"]>;
	/** Create a Threads poll (`POST /api/v1/threads/posts/create/poll`) */
	postsCreatePoll: (body: PosttuPaths["POST /api/v1/threads/posts/create/poll"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/create/poll"]["response"]>;
	/** Get Threads poll results (`GET /api/v1/threads/posts/poll/item`) */
	postsPollItem: (query: PosttuPaths["GET /api/v1/threads/posts/poll/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/threads/posts/poll/item"]["response"]>;
	/** Get Threads poll results (`POST /api/v1/threads/posts/poll/get`) */
	postsPollGet: (body: PosttuPaths["POST /api/v1/threads/posts/poll/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/poll/get"]["response"]>;
	/** Repost a Threads post (`POST /api/v1/threads/posts/repost`) */
	postsRepost: (body: PosttuPaths["POST /api/v1/threads/posts/repost"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/repost"]["response"]>;
	/** Remove a Threads repost (`POST /api/v1/threads/posts/unrepost`) */
	postsUnrepost: (body: PosttuPaths["POST /api/v1/threads/posts/unrepost"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/unrepost"]["response"]>;
	/** List Threads reposts (`GET /api/v1/threads/posts/reposts`) */
	postsReposts: (query: PosttuPaths["GET /api/v1/threads/posts/reposts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/threads/posts/reposts"]["response"]>;
	/** List Threads reposts (`POST /api/v1/threads/posts/reposts/list`) */
	postsRepostsList: (body: PosttuPaths["POST /api/v1/threads/posts/reposts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/reposts/list"]["response"]>;
	/** Quote a Threads post (`POST /api/v1/threads/posts/quote`) */
	postsQuote: (body: PosttuPaths["POST /api/v1/threads/posts/quote"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/quote"]["response"]>;
	/** List Threads quote posts (`GET /api/v1/threads/posts/quotes`) */
	postsQuotes: (query: PosttuPaths["GET /api/v1/threads/posts/quotes"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/threads/posts/quotes"]["response"]>;
	/** List Threads quote posts (`POST /api/v1/threads/posts/quotes/list`) */
	postsQuotesList: (body: PosttuPaths["POST /api/v1/threads/posts/quotes/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/quotes/list"]["response"]>;
	/** Create a Threads quote post (`POST /api/v1/threads/posts/create/quote`) */
	postsCreateQuote: (body: PosttuPaths["POST /api/v1/threads/posts/create/quote"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/create/quote"]["response"]>;
	/** Reply to a Threads post (`POST /api/v1/threads/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/threads/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/comments/create"]["response"]>;
	/** Hide a Threads reply (`POST /api/v1/threads/posts/comments/hide`) */
	postsCommentsHide: (body: PosttuPaths["POST /api/v1/threads/posts/comments/hide"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/posts/comments/hide"]["response"]>;
	/** Search Threads posts (`POST /api/v1/threads/search`) */
	search: (body: PosttuPaths["POST /api/v1/threads/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/threads/search"]["response"]>;
}

export interface BlueskyNamespace {
	/** Get the authenticated Bluesky profile (`GET /api/v1/bluesky/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/bluesky/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/account/me"]["response"]>;
	/** Get the authenticated Bluesky profile (`POST /api/v1/bluesky/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/bluesky/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/account/me"]["response"]>;
	/** List Bluesky lists (`GET /api/v1/bluesky/lists`) */
	listsGet: (query: PosttuPaths["GET /api/v1/bluesky/lists"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/lists"]["response"]>;
	/** List Bluesky lists (`POST /api/v1/bluesky/lists`) */
	lists: (body: PosttuPaths["POST /api/v1/bluesky/lists"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/lists"]["response"]>;
	/** Block a Bluesky user (`POST /api/v1/bluesky/users/block`) */
	usersBlock: (body: PosttuPaths["POST /api/v1/bluesky/users/block"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/users/block"]["response"]>;
	/** Unblock a Bluesky user (`POST /api/v1/bluesky/users/unblock`) */
	usersUnblock: (body: PosttuPaths["POST /api/v1/bluesky/users/unblock"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/users/unblock"]["response"]>;
	/** Mute a Bluesky user (`POST /api/v1/bluesky/users/mute`) */
	usersMute: (body: PosttuPaths["POST /api/v1/bluesky/users/mute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/users/mute"]["response"]>;
	/** Unmute a Bluesky user (`POST /api/v1/bluesky/users/unmute`) */
	usersUnmute: (body: PosttuPaths["POST /api/v1/bluesky/users/unmute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/users/unmute"]["response"]>;
	/** List Bluesky mentions (`POST /api/v1/bluesky/mentions`) */
	mentions: (body: PosttuPaths["POST /api/v1/bluesky/mentions"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/mentions"]["response"]>;
	/** Get the Bluesky home feed (`GET /api/v1/bluesky/feeds`) */
	feedsGet: (query: PosttuPaths["GET /api/v1/bluesky/feeds"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/feeds"]["response"]>;
	/** Get the Bluesky home feed (`POST /api/v1/bluesky/feeds`) */
	feeds: (body: PosttuPaths["POST /api/v1/bluesky/feeds"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/feeds"]["response"]>;
	/** Send a Bluesky DM (`POST /api/v1/bluesky/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/bluesky/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/conversations/message/send"]["response"]>;
	/** Get a Bluesky post (`GET /api/v1/bluesky/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/bluesky/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/posts/item"]["response"]>;
	/** Get Bluesky posts (`POST /api/v1/bluesky/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/bluesky/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/get"]["response"]>;
	/** List Bluesky posts (`GET /api/v1/bluesky/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/bluesky/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/posts"]["response"]>;
	/** List Bluesky posts (`POST /api/v1/bluesky/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/bluesky/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/list"]["response"]>;
	/** Delete Bluesky posts (`POST /api/v1/bluesky/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/bluesky/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/delete"]["response"]>;
	/** Like a Bluesky post (`POST /api/v1/bluesky/posts/like`) */
	postsLike: (body: PosttuPaths["POST /api/v1/bluesky/posts/like"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/like"]["response"]>;
	/** Repost a Bluesky post (`POST /api/v1/bluesky/posts/repost`) */
	postsRepost: (body: PosttuPaths["POST /api/v1/bluesky/posts/repost"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/repost"]["response"]>;
	/** Resolve Bluesky posts by URL (`POST /api/v1/bluesky/posts/global/find`) */
	postsGlobalFind: (body: PosttuPaths["POST /api/v1/bluesky/posts/global/find"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/global/find"]["response"]>;
	/** Like Bluesky posts by URL (`POST /api/v1/bluesky/posts/global/like`) */
	postsGlobalLike: (body: PosttuPaths["POST /api/v1/bluesky/posts/global/like"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/global/like"]["response"]>;
	/** Reply to a Bluesky post (`POST /api/v1/bluesky/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/bluesky/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/comments/create"]["response"]>;
	/** Delete a Bluesky comment (`POST /api/v1/bluesky/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/bluesky/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/comments/delete"]["response"]>;
	/** Hide a Bluesky comment (`POST /api/v1/bluesky/posts/comments/hide`) */
	postsCommentsHide: (body: PosttuPaths["POST /api/v1/bluesky/posts/comments/hide"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/comments/hide"]["response"]>;
	/** Report a Bluesky comment (`POST /api/v1/bluesky/posts/comments/report`) */
	postsCommentsReport: (body: PosttuPaths["POST /api/v1/bluesky/posts/comments/report"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/comments/report"]["response"]>;
	/** Get a Bluesky comment thread (`GET /api/v1/bluesky/posts/comments/item`) */
	postsCommentsItem: (query: PosttuPaths["GET /api/v1/bluesky/posts/comments/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/posts/comments/item"]["response"]>;
	/** Get a Bluesky comment thread (`POST /api/v1/bluesky/posts/comments/get`) */
	postsCommentsGet: (body: PosttuPaths["POST /api/v1/bluesky/posts/comments/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/posts/comments/get"]["response"]>;
	/** List Bluesky conversations (`GET /api/v1/bluesky/conversations`) */
	conversationsGet: (query: PosttuPaths["GET /api/v1/bluesky/conversations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/conversations"]["response"]>;
	/** List Bluesky conversations (`POST /api/v1/bluesky/conversations`) */
	conversations: (body: PosttuPaths["POST /api/v1/bluesky/conversations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/conversations"]["response"]>;
	/** List Bluesky conversation messages (`GET /api/v1/bluesky/conversations/messages`) */
	conversationsMessagesGet: (query: PosttuPaths["GET /api/v1/bluesky/conversations/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/bluesky/conversations/messages"]["response"]>;
	/** List Bluesky conversation messages (`POST /api/v1/bluesky/conversations/messages`) */
	conversationsMessages: (body: PosttuPaths["POST /api/v1/bluesky/conversations/messages"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/bluesky/conversations/messages"]["response"]>;
}

export interface FacebookNamespace {
	/** Get the Facebook page profile (`GET /api/v1/facebook/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/facebook/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/account/me"]["response"]>;
	/** Get the Facebook page profile (`POST /api/v1/facebook/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/facebook/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/account/me"]["response"]>;
	/** Get the Facebook page picture (`GET /api/v1/facebook/account/picture`) */
	accountPictureGet: (query: PosttuPaths["GET /api/v1/facebook/account/picture"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/account/picture"]["response"]>;
	/** Get the Facebook page picture (`POST /api/v1/facebook/account/picture`) */
	accountPicture: (body: PosttuPaths["POST /api/v1/facebook/account/picture"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/account/picture"]["response"]>;
	/** Get Facebook page overview metrics (`GET /api/v1/facebook/account/overview`) */
	accountOverviewGet: (query: PosttuPaths["GET /api/v1/facebook/account/overview"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/account/overview"]["response"]>;
	/** Get Facebook page overview metrics (`POST /api/v1/facebook/account/overview`) */
	accountOverview: (body: PosttuPaths["POST /api/v1/facebook/account/overview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/account/overview"]["response"]>;
	/** Query Facebook insights (`GET /api/v1/facebook/analytics`) */
	analyticsGet: (query: PosttuPaths["GET /api/v1/facebook/analytics"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/analytics"]["response"]>;
	/** Query Facebook insights (`POST /api/v1/facebook/analytics`) */
	analytics: (body: PosttuPaths["POST /api/v1/facebook/analytics"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/analytics"]["response"]>;
	/** List Facebook conversations (`GET /api/v1/facebook/conversations`) */
	conversationsQuery: (query: PosttuPaths["GET /api/v1/facebook/conversations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/conversations"]["response"]>;
	/** List Facebook conversations (`POST /api/v1/facebook/conversations`) */
	conversations: (body: PosttuPaths["POST /api/v1/facebook/conversations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations"]["response"]>;
	/** List Facebook conversation messages (`GET /api/v1/facebook/conversations/messages`) */
	conversationsMessagesGet: (query: PosttuPaths["GET /api/v1/facebook/conversations/messages"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/conversations/messages"]["response"]>;
	/** List Facebook conversation messages (`POST /api/v1/facebook/conversations/messages`) */
	conversationsMessages: (body: PosttuPaths["POST /api/v1/facebook/conversations/messages"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/messages"]["response"]>;
	/** Send a Facebook DM (`POST /api/v1/facebook/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/facebook/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/message/send"]["response"]>;
	/** Get a Facebook conversation (`GET /api/v1/facebook/conversations/item`) */
	conversationsItem: (query: PosttuPaths["GET /api/v1/facebook/conversations/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/conversations/item"]["response"]>;
	/** Get a Facebook conversation (`POST /api/v1/facebook/conversations/get`) */
	conversationsGet: (body: PosttuPaths["POST /api/v1/facebook/conversations/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/get"]["response"]>;
	/** List conversations for a Facebook page (`GET /api/v1/facebook/conversations/list`) */
	conversationsListGet: (query: PosttuPaths["GET /api/v1/facebook/conversations/list"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/conversations/list"]["response"]>;
	/** List conversations for a Facebook page (`POST /api/v1/facebook/conversations/list`) */
	conversationsList: (body: PosttuPaths["POST /api/v1/facebook/conversations/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/list"]["response"]>;
	/** Find the conversation with a Facebook user (`GET /api/v1/facebook/conversations/find`) */
	conversationsFindGet: (query: PosttuPaths["GET /api/v1/facebook/conversations/find"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/conversations/find"]["response"]>;
	/** Find the conversation with a Facebook user (`POST /api/v1/facebook/conversations/find`) */
	conversationsFind: (body: PosttuPaths["POST /api/v1/facebook/conversations/find"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/find"]["response"]>;
	/** List conversations owned by the page (`GET /api/v1/facebook/conversations/owned`) */
	conversationsOwnedGet: (query: PosttuPaths["GET /api/v1/facebook/conversations/owned"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/conversations/owned"]["response"]>;
	/** List conversations owned by the page (`POST /api/v1/facebook/conversations/owned`) */
	conversationsOwned: (body: PosttuPaths["POST /api/v1/facebook/conversations/owned"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/owned"]["response"]>;
	/** Get a Facebook message (`GET /api/v1/facebook/conversations/message/item`) */
	conversationsMessageItem: (query: PosttuPaths["GET /api/v1/facebook/conversations/message/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/conversations/message/item"]["response"]>;
	/** Get a Facebook message (`POST /api/v1/facebook/conversations/message/get`) */
	conversationsMessageGet: (body: PosttuPaths["POST /api/v1/facebook/conversations/message/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/message/get"]["response"]>;
	/** Send a Facebook media attachment (`POST /api/v1/facebook/conversations/message/send/media`) */
	conversationsMessageSendMedia: (body: PosttuPaths["POST /api/v1/facebook/conversations/message/send/media"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/message/send/media"]["response"]>;
	/** Send Facebook images in a conversation (`POST /api/v1/facebook/conversations/message/send/images`) */
	conversationsMessageSendImages: (body: PosttuPaths["POST /api/v1/facebook/conversations/message/send/images"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/conversations/message/send/images"]["response"]>;
	/** Get a Facebook post (`GET /api/v1/facebook/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/facebook/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/posts/item"]["response"]>;
	/** Get a Facebook post (`POST /api/v1/facebook/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/facebook/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/get"]["response"]>;
	/** List Facebook posts (`GET /api/v1/facebook/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/facebook/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/posts"]["response"]>;
	/** List Facebook posts (`POST /api/v1/facebook/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/facebook/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/list"]["response"]>;
	/** Delete Facebook posts (`POST /api/v1/facebook/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/facebook/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/delete"]["response"]>;
	/** Get Facebook post overview metrics (`GET /api/v1/facebook/posts/overview`) */
	postsOverviewGet: (query: PosttuPaths["GET /api/v1/facebook/posts/overview"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/facebook/posts/overview"]["response"]>;
	/** Get Facebook post overview metrics (`POST /api/v1/facebook/posts/overview`) */
	postsOverview: (body: PosttuPaths["POST /api/v1/facebook/posts/overview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/overview"]["response"]>;
	/** Get Facebook video analytics (`POST /api/v1/facebook/posts/analytics/video`) */
	postsAnalyticsVideo: (body: PosttuPaths["POST /api/v1/facebook/posts/analytics/video"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/analytics/video"]["response"]>;
	/** Create a Facebook comment (`POST /api/v1/facebook/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/facebook/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/comments/create"]["response"]>;
	/** Delete a Facebook comment (`POST /api/v1/facebook/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/facebook/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/comments/delete"]["response"]>;
	/** Hide a Facebook comment (`POST /api/v1/facebook/posts/comments/hide`) */
	postsCommentsHide: (body: PosttuPaths["POST /api/v1/facebook/posts/comments/hide"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/facebook/posts/comments/hide"]["response"]>;
}

export interface PinterestNamespace {
	/** Get the authenticated Pinterest account (`GET /api/v1/pinterest/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/pinterest/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/account/me"]["response"]>;
	/** Get the authenticated Pinterest account (`POST /api/v1/pinterest/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/pinterest/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/account/me"]["response"]>;
	/** List Pinterest boards (`GET /api/v1/pinterest/boards`) */
	boards: (query: PosttuPaths["GET /api/v1/pinterest/boards"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/boards"]["response"]>;
	/** List Pinterest boards (`POST /api/v1/pinterest/boards/list`) */
	boardsList: (body: PosttuPaths["POST /api/v1/pinterest/boards/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/list"]["response"]>;
	/** Get a Pinterest board (`GET /api/v1/pinterest/boards/item`) */
	boardsItem: (query: PosttuPaths["GET /api/v1/pinterest/boards/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/boards/item"]["response"]>;
	/** Get a Pinterest board (`POST /api/v1/pinterest/boards/get`) */
	boardsGet: (body: PosttuPaths["POST /api/v1/pinterest/boards/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/get"]["response"]>;
	/** Create a Pinterest board (`POST /api/v1/pinterest/boards/create`) */
	boardsCreate: (body: PosttuPaths["POST /api/v1/pinterest/boards/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/create"]["response"]>;
	/** List Pinterest board sections (`GET /api/v1/pinterest/boards/sections`) */
	boardsSectionsGet: (query: PosttuPaths["GET /api/v1/pinterest/boards/sections"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/boards/sections"]["response"]>;
	/** List Pinterest board sections (`POST /api/v1/pinterest/boards/sections`) */
	boardsSections: (body: PosttuPaths["POST /api/v1/pinterest/boards/sections"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/sections"]["response"]>;
	/** Update a Pinterest board (`POST /api/v1/pinterest/boards/update`) */
	boardsUpdate: (body: PosttuPaths["POST /api/v1/pinterest/boards/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/update"]["response"]>;
	/** Delete a Pinterest board (`POST /api/v1/pinterest/boards/delete`) */
	boardsDelete: (body: PosttuPaths["POST /api/v1/pinterest/boards/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/delete"]["response"]>;
	/** List pins on a Pinterest board (`GET /api/v1/pinterest/boards/pins`) */
	boardsPinsGet: (query: PosttuPaths["GET /api/v1/pinterest/boards/pins"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/boards/pins"]["response"]>;
	/** List pins on a Pinterest board (`POST /api/v1/pinterest/boards/pins`) */
	boardsPins: (body: PosttuPaths["POST /api/v1/pinterest/boards/pins"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/pins"]["response"]>;
	/** Create a Pinterest board section (`POST /api/v1/pinterest/boards/sections/create`) */
	boardsSectionsCreate: (body: PosttuPaths["POST /api/v1/pinterest/boards/sections/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/sections/create"]["response"]>;
	/** Update a Pinterest board section (`POST /api/v1/pinterest/boards/sections/update`) */
	boardsSectionsUpdate: (body: PosttuPaths["POST /api/v1/pinterest/boards/sections/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/sections/update"]["response"]>;
	/** Delete a Pinterest board section (`POST /api/v1/pinterest/boards/sections/delete`) */
	boardsSectionsDelete: (body: PosttuPaths["POST /api/v1/pinterest/boards/sections/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/sections/delete"]["response"]>;
	/** List pins on a Pinterest board section (`GET /api/v1/pinterest/boards/sections/pins`) */
	boardsSectionsPinsGet: (query: PosttuPaths["GET /api/v1/pinterest/boards/sections/pins"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/boards/sections/pins"]["response"]>;
	/** List pins on a Pinterest board section (`POST /api/v1/pinterest/boards/sections/pins`) */
	boardsSectionsPins: (body: PosttuPaths["POST /api/v1/pinterest/boards/sections/pins"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/boards/sections/pins"]["response"]>;
	/** List Pinterest pins (`GET /api/v1/pinterest/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/pinterest/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/posts"]["response"]>;
	/** List Pinterest pins (`POST /api/v1/pinterest/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/pinterest/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/posts/list"]["response"]>;
	/** Get a Pinterest pin (`GET /api/v1/pinterest/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/pinterest/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/posts/item"]["response"]>;
	/** Get a Pinterest pin (`POST /api/v1/pinterest/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/pinterest/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/posts/get"]["response"]>;
	/** Delete a Pinterest pin (`POST /api/v1/pinterest/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/pinterest/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/posts/delete"]["response"]>;
	/** Update a Pinterest pin (`POST /api/v1/pinterest/posts/update`) */
	postsUpdate: (body: PosttuPaths["POST /api/v1/pinterest/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/posts/update"]["response"]>;
	/** Save a Pinterest pin to a board (`POST /api/v1/pinterest/posts/save`) */
	postsSave: (body: PosttuPaths["POST /api/v1/pinterest/posts/save"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/posts/save"]["response"]>;
	/** Get Pinterest analytics for multiple pins (`POST /api/v1/pinterest/analytics/pins`) */
	analyticsPins: (body: PosttuPaths["POST /api/v1/pinterest/analytics/pins"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/analytics/pins"]["response"]>;
	/** List Pinterest media uploads (`GET /api/v1/pinterest/media`) */
	media: (query: PosttuPaths["GET /api/v1/pinterest/media"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/media"]["response"]>;
	/** List Pinterest media uploads (`POST /api/v1/pinterest/media/list`) */
	mediaList: (body: PosttuPaths["POST /api/v1/pinterest/media/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/media/list"]["response"]>;
	/** Register a Pinterest media upload (`POST /api/v1/pinterest/media/register`) */
	mediaRegister: (body: PosttuPaths["POST /api/v1/pinterest/media/register"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/media/register"]["response"]>;
	/** Get Pinterest media upload status (`POST /api/v1/pinterest/media/get`) */
	mediaGet: (body: PosttuPaths["POST /api/v1/pinterest/media/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/media/get"]["response"]>;
	/** List the Pinterest account's pins (`GET /api/v1/pinterest/posts/pins`) */
	postsPinsGet: (query: PosttuPaths["GET /api/v1/pinterest/posts/pins"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/pinterest/posts/pins"]["response"]>;
	/** List the Pinterest account's pins (`POST /api/v1/pinterest/posts/pins`) */
	postsPins: (body: PosttuPaths["POST /api/v1/pinterest/posts/pins"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/pinterest/posts/pins"]["response"]>;
}

export interface RedditNamespace {
	/** Get the authenticated Reddit creator profile (`GET /api/v1/reddit/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/reddit/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/reddit/account/me"]["response"]>;
	/** Get the authenticated Reddit creator profile (`POST /api/v1/reddit/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/reddit/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/account/me"]["response"]>;
	/** Look up a Reddit user profile (`GET /api/v1/reddit/users/profile`) */
	usersProfileGet: (query: PosttuPaths["GET /api/v1/reddit/users/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/reddit/users/profile"]["response"]>;
	/** Look up a Reddit user profile (`POST /api/v1/reddit/users/profile`) */
	usersProfile: (body: PosttuPaths["POST /api/v1/reddit/users/profile"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/users/profile"]["response"]>;
	/** Search subreddits by name (`POST /api/v1/reddit/subreddits/search-by-name`) */
	subredditsSearchByName: (body: PosttuPaths["POST /api/v1/reddit/subreddits/search-by-name"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/subreddits/search-by-name"]["response"]>;
	/** Search subreddits by relevance (`POST /api/v1/reddit/subreddits/search`) */
	subredditsSearch: (body: PosttuPaths["POST /api/v1/reddit/subreddits/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/subreddits/search"]["response"]>;
	/** List a subreddit's post flair templates (`GET /api/v1/reddit/subreddits/flairs`) */
	subredditsFlairsGet: (query: PosttuPaths["GET /api/v1/reddit/subreddits/flairs"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/reddit/subreddits/flairs"]["response"]>;
	/** List a subreddit's post flair templates (`POST /api/v1/reddit/subreddits/flairs`) */
	subredditsFlairs: (body: PosttuPaths["POST /api/v1/reddit/subreddits/flairs"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/subreddits/flairs"]["response"]>;
	/** List a subreddit's wiki pages (`GET /api/v1/reddit/subreddits/wiki`) */
	subredditsWikiGet: (query: PosttuPaths["GET /api/v1/reddit/subreddits/wiki"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/reddit/subreddits/wiki"]["response"]>;
	/** List a subreddit's wiki pages (`POST /api/v1/reddit/subreddits/wiki`) */
	subredditsWiki: (body: PosttuPaths["POST /api/v1/reddit/subreddits/wiki"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/subreddits/wiki"]["response"]>;
	/** Get a subreddit's wiki page (`GET /api/v1/reddit/subreddits/wiki/page`) */
	subredditsWikiPageGet: (query: PosttuPaths["GET /api/v1/reddit/subreddits/wiki/page"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/reddit/subreddits/wiki/page"]["response"]>;
	/** Get a subreddit's wiki page (`POST /api/v1/reddit/subreddits/wiki/page`) */
	subredditsWikiPage: (body: PosttuPaths["POST /api/v1/reddit/subreddits/wiki/page"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/subreddits/wiki/page"]["response"]>;
	/** Get a Reddit post (`GET /api/v1/reddit/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/reddit/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/reddit/posts/item"]["response"]>;
	/** Get a Reddit post (`POST /api/v1/reddit/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/reddit/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/get"]["response"]>;
	/** List Reddit posts (`GET /api/v1/reddit/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/reddit/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/reddit/posts"]["response"]>;
	/** List Reddit posts (`POST /api/v1/reddit/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/reddit/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/list"]["response"]>;
	/** Delete Reddit posts (`POST /api/v1/reddit/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/reddit/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/delete"]["response"]>;
	/** Sticky a Reddit post (`POST /api/v1/reddit/posts/sticky`) */
	postsSticky: (body: PosttuPaths["POST /api/v1/reddit/posts/sticky"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/sticky"]["response"]>;
	/** Update a Reddit post (`POST /api/v1/reddit/posts/update`) */
	postsUpdate: (body: PosttuPaths["POST /api/v1/reddit/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/update"]["response"]>;
	/** Vote on a Reddit post (`POST /api/v1/reddit/posts/vote`) */
	postsVote: (body: PosttuPaths["POST /api/v1/reddit/posts/vote"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/vote"]["response"]>;
	/** Create a Reddit comment (`POST /api/v1/reddit/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/reddit/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/comments/create"]["response"]>;
	/** Delete a Reddit comment (`POST /api/v1/reddit/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/reddit/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/comments/delete"]["response"]>;
	/** Update a Reddit comment (`POST /api/v1/reddit/posts/comments/update`) */
	postsCommentsUpdate: (body: PosttuPaths["POST /api/v1/reddit/posts/comments/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/comments/update"]["response"]>;
	/** Vote on a Reddit comment (`POST /api/v1/reddit/posts/comments/vote`) */
	postsCommentsVote: (body: PosttuPaths["POST /api/v1/reddit/posts/comments/vote"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/comments/vote"]["response"]>;
	/** Reply to a Reddit comment (`POST /api/v1/reddit/posts/comments/reply`) */
	postsCommentsReply: (body: PosttuPaths["POST /api/v1/reddit/posts/comments/reply"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/posts/comments/reply"]["response"]>;
	/** Fetches item(s) by fullnames, url, or subreddits (`POST /api/v1/reddit/info`) */
	info: (body?: PosttuPaths["POST /api/v1/reddit/info"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/reddit/info"]["response"]>;
}

export interface SnapchatNamespace {
	/** Get the authenticated Snapchat profile (`GET /api/v1/snapchat/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/snapchat/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/account/me"]["response"]>;
	/** Get the authenticated Snapchat profile (`POST /api/v1/snapchat/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/snapchat/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/account/me"]["response"]>;
	/** Get a Snapchat user profile (`GET /api/v1/snapchat/users/item`) */
	usersItem: (query: PosttuPaths["GET /api/v1/snapchat/users/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/users/item"]["response"]>;
	/** Get a Snapchat user profile (`POST /api/v1/snapchat/users/get`) */
	usersGet: (body: PosttuPaths["POST /api/v1/snapchat/users/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/users/get"]["response"]>;
	/** List organization public profiles (`GET /api/v1/snapchat/organizations/profiles`) */
	organizationsProfilesGet: (query: PosttuPaths["GET /api/v1/snapchat/organizations/profiles"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/organizations/profiles"]["response"]>;
	/** List organization public profiles (`POST /api/v1/snapchat/organizations/profiles`) */
	organizationsProfiles: (body: PosttuPaths["POST /api/v1/snapchat/organizations/profiles"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/organizations/profiles"]["response"]>;
	/** Discover Snapchat users (`GET /api/v1/snapchat/users/discover`) */
	usersDiscoverGet: (query: PosttuPaths["GET /api/v1/snapchat/users/discover"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/users/discover"]["response"]>;
	/** Discover Snapchat users (`POST /api/v1/snapchat/users/discover`) */
	usersDiscover: (body: PosttuPaths["POST /api/v1/snapchat/users/discover"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/users/discover"]["response"]>;
	/** Search Snapchat users (`POST /api/v1/snapchat/search`) */
	search: (body: PosttuPaths["POST /api/v1/snapchat/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/search"]["response"]>;
	/** Get a Snapchat post (`GET /api/v1/snapchat/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/snapchat/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/item"]["response"]>;
	/** Get Snapchat posts (`POST /api/v1/snapchat/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/snapchat/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/get"]["response"]>;
	/** Get a Snapchat post overview (`GET /api/v1/snapchat/posts/overview`) */
	postsOverviewGet: (query: PosttuPaths["GET /api/v1/snapchat/posts/overview"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/overview"]["response"]>;
	/** Get a Snapchat post overview (`POST /api/v1/snapchat/posts/overview`) */
	postsOverview: (body: PosttuPaths["POST /api/v1/snapchat/posts/overview"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/overview"]["response"]>;
	/** List Snapchat stories (`GET /api/v1/snapchat/posts/stories`) */
	postsStoriesGet: (query: PosttuPaths["GET /api/v1/snapchat/posts/stories"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/stories"]["response"]>;
	/** List Snapchat stories (`POST /api/v1/snapchat/posts/stories`) */
	postsStories: (body: PosttuPaths["POST /api/v1/snapchat/posts/stories"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/stories"]["response"]>;
	/** List snaps in a Snapchat story (`GET /api/v1/snapchat/posts/stories/snaps`) */
	postsStoriesSnapsGet: (query: PosttuPaths["GET /api/v1/snapchat/posts/stories/snaps"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/stories/snaps"]["response"]>;
	/** List snaps in a Snapchat story (`POST /api/v1/snapchat/posts/stories/snaps`) */
	postsStoriesSnaps: (body: PosttuPaths["POST /api/v1/snapchat/posts/stories/snaps"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/stories/snaps"]["response"]>;
	/** List saved Snapchat stories (`GET /api/v1/snapchat/posts/stories/saved`) */
	postsStoriesSavedGet: (query: PosttuPaths["GET /api/v1/snapchat/posts/stories/saved"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/stories/saved"]["response"]>;
	/** List saved Snapchat stories (`POST /api/v1/snapchat/posts/stories/saved`) */
	postsStoriesSaved: (body: PosttuPaths["POST /api/v1/snapchat/posts/stories/saved"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/stories/saved"]["response"]>;
	/** List snaps in a saved Snapchat story (`GET /api/v1/snapchat/posts/stories/saved/snaps`) */
	postsStoriesSavedSnapsGet: (query: PosttuPaths["GET /api/v1/snapchat/posts/stories/saved/snaps"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/stories/saved/snaps"]["response"]>;
	/** List snaps in a saved Snapchat story (`POST /api/v1/snapchat/posts/stories/saved/snaps`) */
	postsStoriesSavedSnaps: (body: PosttuPaths["POST /api/v1/snapchat/posts/stories/saved/snaps"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/stories/saved/snaps"]["response"]>;
	/** List Snapchat Spotlight posts (`GET /api/v1/snapchat/posts/spotlight`) */
	postsSpotlight: (query: PosttuPaths["GET /api/v1/snapchat/posts/spotlight"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/spotlight"]["response"]>;
	/** List Snapchat Spotlight posts (`POST /api/v1/snapchat/posts/spotlight/list`) */
	postsSpotlightList: (body: PosttuPaths["POST /api/v1/snapchat/posts/spotlight/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/spotlight/list"]["response"]>;
	/** Get a Snapchat Spotlight post (`GET /api/v1/snapchat/posts/spotlight/item`) */
	postsSpotlightItem: (query: PosttuPaths["GET /api/v1/snapchat/posts/spotlight/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/posts/spotlight/item"]["response"]>;
	/** Get a Snapchat Spotlight post (`POST /api/v1/snapchat/posts/spotlight/get`) */
	postsSpotlightGet: (body: PosttuPaths["POST /api/v1/snapchat/posts/spotlight/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/posts/spotlight/get"]["response"]>;
	/** Get Snapchat analytics stats (`GET /api/v1/snapchat/analytics/stats`) */
	analyticsStatsGet: (query: PosttuPaths["GET /api/v1/snapchat/analytics/stats"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/snapchat/analytics/stats"]["response"]>;
	/** Get Snapchat analytics stats (`POST /api/v1/snapchat/analytics/stats`) */
	analyticsStats: (body: PosttuPaths["POST /api/v1/snapchat/analytics/stats"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/snapchat/analytics/stats"]["response"]>;
}

export interface MastodonNamespace {
	/** Get the authenticated Mastodon account (`GET /api/v1/mastodon/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/mastodon/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/account/me"]["response"]>;
	/** Get the authenticated Mastodon account (`POST /api/v1/mastodon/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/mastodon/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/account/me"]["response"]>;
	/** Get a Mastodon account (`GET /api/v1/mastodon/users/item`) */
	usersItem: (query: PosttuPaths["GET /api/v1/mastodon/users/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/users/item"]["response"]>;
	/** Get a Mastodon account (`POST /api/v1/mastodon/users/get`) */
	usersGet: (body: PosttuPaths["POST /api/v1/mastodon/users/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/get"]["response"]>;
	/** List Mastodon account statuses (`GET /api/v1/mastodon/users/statuses`) */
	usersStatusesGet: (query: PosttuPaths["GET /api/v1/mastodon/users/statuses"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/users/statuses"]["response"]>;
	/** List Mastodon account statuses (`POST /api/v1/mastodon/users/statuses`) */
	usersStatuses: (body: PosttuPaths["POST /api/v1/mastodon/users/statuses"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/statuses"]["response"]>;
	/** Update the Mastodon profile (`POST /api/v1/mastodon/account/update`) */
	accountUpdate: (body: PosttuPaths["POST /api/v1/mastodon/account/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/account/update"]["response"]>;
	/** Get Mastodon account relationships (`POST /api/v1/mastodon/users/relationships`) */
	usersRelationships: (body: PosttuPaths["POST /api/v1/mastodon/users/relationships"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/relationships"]["response"]>;
	/** Follow a Mastodon account (`POST /api/v1/mastodon/users/follow`) */
	usersFollow: (body: PosttuPaths["POST /api/v1/mastodon/users/follow"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/follow"]["response"]>;
	/** Unfollow a Mastodon account (`POST /api/v1/mastodon/users/unfollow`) */
	usersUnfollow: (body: PosttuPaths["POST /api/v1/mastodon/users/unfollow"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/unfollow"]["response"]>;
	/** Block a Mastodon account (`POST /api/v1/mastodon/users/block`) */
	usersBlock: (body: PosttuPaths["POST /api/v1/mastodon/users/block"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/block"]["response"]>;
	/** Unblock a Mastodon account (`POST /api/v1/mastodon/users/unblock`) */
	usersUnblock: (body: PosttuPaths["POST /api/v1/mastodon/users/unblock"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/unblock"]["response"]>;
	/** Mute a Mastodon account (`POST /api/v1/mastodon/users/mute`) */
	usersMute: (body: PosttuPaths["POST /api/v1/mastodon/users/mute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/mute"]["response"]>;
	/** Unmute a Mastodon account (`POST /api/v1/mastodon/users/unmute`) */
	usersUnmute: (body: PosttuPaths["POST /api/v1/mastodon/users/unmute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/users/unmute"]["response"]>;
	/** Search Mastodon accounts, statuses and hashtags (`POST /api/v1/mastodon/search`) */
	search: (body: PosttuPaths["POST /api/v1/mastodon/search"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/search"]["response"]>;
	/** Get a Mastodon status (`GET /api/v1/mastodon/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/mastodon/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/posts/item"]["response"]>;
	/** Get Mastodon statuses (`POST /api/v1/mastodon/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/mastodon/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/get"]["response"]>;
	/** List Mastodon statuses (`GET /api/v1/mastodon/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/mastodon/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/posts"]["response"]>;
	/** List Mastodon statuses (`POST /api/v1/mastodon/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/mastodon/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/list"]["response"]>;
	/** Delete Mastodon statuses (`POST /api/v1/mastodon/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/mastodon/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/delete"]["response"]>;
	/** Update a Mastodon status (`POST /api/v1/mastodon/posts/update`) */
	postsUpdate: (body: PosttuPaths["POST /api/v1/mastodon/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/update"]["response"]>;
	/** Favourite a Mastodon status (`POST /api/v1/mastodon/posts/like`) */
	postsLike: (body: PosttuPaths["POST /api/v1/mastodon/posts/like"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/like"]["response"]>;
	/** Unfavourite a Mastodon status (`POST /api/v1/mastodon/posts/unlike`) */
	postsUnlike: (body: PosttuPaths["POST /api/v1/mastodon/posts/unlike"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/unlike"]["response"]>;
	/** Boost a Mastodon status (`POST /api/v1/mastodon/posts/reblog`) */
	postsReblog: (body: PosttuPaths["POST /api/v1/mastodon/posts/reblog"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/reblog"]["response"]>;
	/** Unboost a Mastodon status (`POST /api/v1/mastodon/posts/unreblog`) */
	postsUnreblog: (body: PosttuPaths["POST /api/v1/mastodon/posts/unreblog"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/unreblog"]["response"]>;
	/** Pin a Mastodon status (`POST /api/v1/mastodon/posts/pin`) */
	postsPin: (body: PosttuPaths["POST /api/v1/mastodon/posts/pin"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/pin"]["response"]>;
	/** Unpin a Mastodon status (`POST /api/v1/mastodon/posts/unpin`) */
	postsUnpin: (body: PosttuPaths["POST /api/v1/mastodon/posts/unpin"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/unpin"]["response"]>;
	/** Bookmark a Mastodon status (`POST /api/v1/mastodon/posts/bookmark`) */
	postsBookmark: (body: PosttuPaths["POST /api/v1/mastodon/posts/bookmark"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/bookmark"]["response"]>;
	/** Unbookmark a Mastodon status (`POST /api/v1/mastodon/posts/unbookmark`) */
	postsUnbookmark: (body: PosttuPaths["POST /api/v1/mastodon/posts/unbookmark"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/unbookmark"]["response"]>;
	/** Mute a Mastodon status (`POST /api/v1/mastodon/posts/mute`) */
	postsMute: (body: PosttuPaths["POST /api/v1/mastodon/posts/mute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/mute"]["response"]>;
	/** Unmute a Mastodon status (`POST /api/v1/mastodon/posts/unmute`) */
	postsUnmute: (body: PosttuPaths["POST /api/v1/mastodon/posts/unmute"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/unmute"]["response"]>;
	/** Get a Mastodon poll (`GET /api/v1/mastodon/polls/item`) */
	pollsItem: (query: PosttuPaths["GET /api/v1/mastodon/polls/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/polls/item"]["response"]>;
	/** Get a Mastodon poll (`POST /api/v1/mastodon/polls/get`) */
	pollsGet: (body: PosttuPaths["POST /api/v1/mastodon/polls/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/polls/get"]["response"]>;
	/** Vote in a Mastodon poll (`POST /api/v1/mastodon/polls/vote`) */
	pollsVote: (body: PosttuPaths["POST /api/v1/mastodon/polls/vote"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/polls/vote"]["response"]>;
	/** Get a Mastodon comment thread (`GET /api/v1/mastodon/posts/comments/item`) */
	postsCommentsItem: (query: PosttuPaths["GET /api/v1/mastodon/posts/comments/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/posts/comments/item"]["response"]>;
	/** Get a Mastodon comment thread (`POST /api/v1/mastodon/posts/comments/get`) */
	postsCommentsGet: (body: PosttuPaths["POST /api/v1/mastodon/posts/comments/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/comments/get"]["response"]>;
	/** Reply to a Mastodon status (`POST /api/v1/mastodon/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/mastodon/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/comments/create"]["response"]>;
	/** Delete a Mastodon comment (`POST /api/v1/mastodon/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/mastodon/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/posts/comments/delete"]["response"]>;
	/** List Mastodon conversations (`GET /api/v1/mastodon/conversations`) */
	conversationsGet: (query: PosttuPaths["GET /api/v1/mastodon/conversations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/conversations"]["response"]>;
	/** List Mastodon conversations (`POST /api/v1/mastodon/conversations`) */
	conversations: (body: PosttuPaths["POST /api/v1/mastodon/conversations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/conversations"]["response"]>;
	/** Mark a Mastodon conversation as read (`POST /api/v1/mastodon/conversations/read`) */
	conversationsRead: (body: PosttuPaths["POST /api/v1/mastodon/conversations/read"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/conversations/read"]["response"]>;
	/** Delete a Mastodon conversation (`POST /api/v1/mastodon/conversations/delete`) */
	conversationsDelete: (body: PosttuPaths["POST /api/v1/mastodon/conversations/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/conversations/delete"]["response"]>;
	/** Find the conversation related to a status (`GET /api/v1/mastodon/conversations/find-by-status`) */
	conversationsFindByStatusGet: (query: PosttuPaths["GET /api/v1/mastodon/conversations/find-by-status"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/conversations/find-by-status"]["response"]>;
	/** Find the conversation related to a status (`POST /api/v1/mastodon/conversations/find-by-status`) */
	conversationsFindByStatus: (body: PosttuPaths["POST /api/v1/mastodon/conversations/find-by-status"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/conversations/find-by-status"]["response"]>;
	/** Send a Mastodon direct message (`POST /api/v1/mastodon/conversations/message/send`) */
	conversationsMessageSend: (body: PosttuPaths["POST /api/v1/mastodon/conversations/message/send"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/conversations/message/send"]["response"]>;
	/** Get a Mastodon media attachment (`GET /api/v1/mastodon/media/item`) */
	mediaItem: (query: PosttuPaths["GET /api/v1/mastodon/media/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/mastodon/media/item"]["response"]>;
	/** Get a Mastodon media attachment (`POST /api/v1/mastodon/media/get`) */
	mediaGet: (body: PosttuPaths["POST /api/v1/mastodon/media/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/media/get"]["response"]>;
	/** Update a Mastodon media attachment (`POST /api/v1/mastodon/media/update`) */
	mediaUpdate: (body: PosttuPaths["POST /api/v1/mastodon/media/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/mastodon/media/update"]["response"]>;
}

export interface GoogleBusinessNamespace {
	/** Get the authenticated Google Business account (`GET /api/v1/google-business/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/google-business/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/google-business/account/me"]["response"]>;
	/** Get the authenticated Google Business account (`POST /api/v1/google-business/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/google-business/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/account/me"]["response"]>;
	/** List Google Business locations (`GET /api/v1/google-business/locations`) */
	locationsGet: (query: PosttuPaths["GET /api/v1/google-business/locations"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/google-business/locations"]["response"]>;
	/** List Google Business locations (`POST /api/v1/google-business/locations`) */
	locations: (body: PosttuPaths["POST /api/v1/google-business/locations"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/locations"]["response"]>;
	/** Subscribe to Google Business notifications (`POST /api/v1/google-business/notifications/subscribe`) */
	notificationsSubscribe: (body: PosttuPaths["POST /api/v1/google-business/notifications/subscribe"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/notifications/subscribe"]["response"]>;
	/** Get Google Business location analytics (`GET /api/v1/google-business/analytics/location`) */
	analyticsLocationGet: (query: PosttuPaths["GET /api/v1/google-business/analytics/location"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/google-business/analytics/location"]["response"]>;
	/** Get Google Business location analytics (`POST /api/v1/google-business/analytics/location`) */
	analyticsLocation: (body: PosttuPaths["POST /api/v1/google-business/analytics/location"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/analytics/location"]["response"]>;
	/** Get Google Business multi-location analytics (`POST /api/v1/google-business/analytics/multi`) */
	analyticsMulti: (body: PosttuPaths["POST /api/v1/google-business/analytics/multi"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/analytics/multi"]["response"]>;
	/** List Google Business media (`GET /api/v1/google-business/media`) */
	media: (query: PosttuPaths["GET /api/v1/google-business/media"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/google-business/media"]["response"]>;
	/** List Google Business media (`POST /api/v1/google-business/media/list`) */
	mediaList: (body: PosttuPaths["POST /api/v1/google-business/media/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/media/list"]["response"]>;
	/** Get a Google Business post (`GET /api/v1/google-business/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/google-business/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/google-business/posts/item"]["response"]>;
	/** Get a Google Business post (`POST /api/v1/google-business/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/google-business/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/posts/get"]["response"]>;
	/** Delete Google Business posts (`POST /api/v1/google-business/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/google-business/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/posts/delete"]["response"]>;
	/** Reply to a Google Business review (`POST /api/v1/google-business/posts/comments/create`) */
	postsCommentsCreate: (body: PosttuPaths["POST /api/v1/google-business/posts/comments/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/posts/comments/create"]["response"]>;
	/** Delete a Google Business review reply (`POST /api/v1/google-business/posts/comments/delete`) */
	postsCommentsDelete: (body: PosttuPaths["POST /api/v1/google-business/posts/comments/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/posts/comments/delete"]["response"]>;
	/** List Google Business reviews (`GET /api/v1/google-business/posts/comments`) */
	postsComments: (query: PosttuPaths["GET /api/v1/google-business/posts/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/google-business/posts/comments"]["response"]>;
	/** List Google Business reviews (`POST /api/v1/google-business/posts/comments/list`) */
	postsCommentsList: (body: PosttuPaths["POST /api/v1/google-business/posts/comments/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/google-business/posts/comments/list"]["response"]>;
}

export interface RedgifsNamespace {
	/** Get the authenticated RedGifs creator profile (`GET /api/v1/redgifs/account/me`) */
	accountMeGet: (query: PosttuPaths["GET /api/v1/redgifs/account/me"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/redgifs/account/me"]["response"]>;
	/** Get the authenticated RedGifs creator profile (`POST /api/v1/redgifs/account/me`) */
	accountMe: (body: PosttuPaths["POST /api/v1/redgifs/account/me"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/account/me"]["response"]>;
	/** List RedGifs tags (`GET /api/v1/redgifs/tags`) */
	tagsGet: (query: PosttuPaths["GET /api/v1/redgifs/tags"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/redgifs/tags"]["response"]>;
	/** List RedGifs tags (`POST /api/v1/redgifs/tags`) */
	tags: (body: PosttuPaths["POST /api/v1/redgifs/tags"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/tags"]["response"]>;
	/** Get a RedGifs post (`GET /api/v1/redgifs/posts/item`) */
	postsItem: (query: PosttuPaths["GET /api/v1/redgifs/posts/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/redgifs/posts/item"]["response"]>;
	/** Get a RedGifs post (`POST /api/v1/redgifs/posts/get`) */
	postsGet: (body: PosttuPaths["POST /api/v1/redgifs/posts/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/get"]["response"]>;
	/** List RedGifs posts (`GET /api/v1/redgifs/posts`) */
	posts: (query: PosttuPaths["GET /api/v1/redgifs/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/redgifs/posts"]["response"]>;
	/** List RedGifs posts (`POST /api/v1/redgifs/posts/list`) */
	postsList: (body: PosttuPaths["POST /api/v1/redgifs/posts/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/list"]["response"]>;
	/** Create a RedGifs alias link (`POST /api/v1/redgifs/posts/aliases/create`) */
	postsAliasesCreate: (body: PosttuPaths["POST /api/v1/redgifs/posts/aliases/create"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/aliases/create"]["response"]>;
	/** List a gif's alias links (`GET /api/v1/redgifs/posts/aliases`) */
	postsAliases: (query: PosttuPaths["GET /api/v1/redgifs/posts/aliases"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/redgifs/posts/aliases"]["response"]>;
	/** List a gif's alias links (`POST /api/v1/redgifs/posts/aliases/list`) */
	postsAliasesList: (body: PosttuPaths["POST /api/v1/redgifs/posts/aliases/list"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/aliases/list"]["response"]>;
	/** Get a RedGifs alias link (`GET /api/v1/redgifs/posts/aliases/item`) */
	postsAliasesItem: (query: PosttuPaths["GET /api/v1/redgifs/posts/aliases/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/redgifs/posts/aliases/item"]["response"]>;
	/** Get a RedGifs alias link (`POST /api/v1/redgifs/posts/aliases/get`) */
	postsAliasesGet: (body: PosttuPaths["POST /api/v1/redgifs/posts/aliases/get"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/aliases/get"]["response"]>;
	/** Delete a RedGifs alias link (`POST /api/v1/redgifs/posts/aliases/delete`) */
	postsAliasesDelete: (body: PosttuPaths["POST /api/v1/redgifs/posts/aliases/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/aliases/delete"]["response"]>;
	/** Hide a RedGifs gif (`POST /api/v1/redgifs/posts/hide`) */
	postsHide: (body: PosttuPaths["POST /api/v1/redgifs/posts/hide"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/hide"]["response"]>;
	/** Update a RedGifs gif (`POST /api/v1/redgifs/posts/update`) */
	postsUpdate: (body: PosttuPaths["POST /api/v1/redgifs/posts/update"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/update"]["response"]>;
	/** Delete a RedGifs gif (`POST /api/v1/redgifs/posts/delete`) */
	postsDelete: (body: PosttuPaths["POST /api/v1/redgifs/posts/delete"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/posts/delete"]["response"]>;
	/** Get RedGifs channel analytics (`GET /api/v1/redgifs/analytics`) */
	analyticsGet: (query: PosttuPaths["GET /api/v1/redgifs/analytics"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/redgifs/analytics"]["response"]>;
	/** Get RedGifs channel analytics (`POST /api/v1/redgifs/analytics`) */
	analytics: (body: PosttuPaths["POST /api/v1/redgifs/analytics"]["body"], options?: PosttuRequestOptions) => Promise<PosttuPaths["POST /api/v1/redgifs/analytics"]["response"]>;
}

export interface ScrapeAmazonNamespace {
	/** Scrape Amazon Shop - Amazon Shop page (`GET /api/v1/scrape/amazon/shop`) */
	shop: (query: PosttuPaths["GET /api/v1/scrape/amazon/shop"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/amazon/shop"]["response"]>;
}

export interface ScrapeAppleMusicNamespace {
	/** Scrape Apple Music - Artist (`GET /api/v1/scrape/apple-music/artist`) */
	artist: (query?: PosttuPaths["GET /api/v1/scrape/apple-music/artist"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/apple-music/artist"]["response"]>;
	/** Scrape Apple Music - Album (`GET /api/v1/scrape/apple-music/album`) */
	album: (query?: PosttuPaths["GET /api/v1/scrape/apple-music/album"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/apple-music/album"]["response"]>;
	/** Scrape Apple Music - Track (`GET /api/v1/scrape/apple-music/track`) */
	track: (query?: PosttuPaths["GET /api/v1/scrape/apple-music/track"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/apple-music/track"]["response"]>;
	/** Scrape Apple Music - Search (`GET /api/v1/scrape/apple-music/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/apple-music/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/apple-music/search"]["response"]>;
}

export interface ScrapeBlueskyNamespace {
	/** Scrape Bluesky - Profile (`GET /api/v1/scrape/bluesky/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/bluesky/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/bluesky/profile"]["response"]>;
	/** Scrape Bluesky - Posts (`GET /api/v1/scrape/bluesky/user/posts`) */
	userPosts: (query?: PosttuPaths["GET /api/v1/scrape/bluesky/user/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/bluesky/user/posts"]["response"]>;
	/** Scrape Bluesky - Post (`GET /api/v1/scrape/bluesky/post`) */
	post: (query: PosttuPaths["GET /api/v1/scrape/bluesky/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/bluesky/post"]["response"]>;
}

export interface ScrapeFacebookNamespace {
	/** Scrape Facebook - Profile (`GET /api/v1/scrape/facebook/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/facebook/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/profile"]["response"]>;
	/** Scrape Facebook - Profile Reels (`GET /api/v1/scrape/facebook/profile/reels`) */
	profileReels: (query: PosttuPaths["GET /api/v1/scrape/facebook/profile/reels"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/profile/reels"]["response"]>;
	/** Scrape Facebook - Profile Photos (`GET /api/v1/scrape/facebook/profile/photos`) */
	profilePhotos: (query: PosttuPaths["GET /api/v1/scrape/facebook/profile/photos"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/profile/photos"]["response"]>;
	/** Scrape Facebook - Profile Posts (`GET /api/v1/scrape/facebook/profile/posts`) */
	profilePosts: (query?: PosttuPaths["GET /api/v1/scrape/facebook/profile/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/profile/posts"]["response"]>;
	/** Scrape Facebook - Profile Events (`GET /api/v1/scrape/facebook/profile/events`) */
	profileEvents: (query: PosttuPaths["GET /api/v1/scrape/facebook/profile/events"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/profile/events"]["response"]>;
	/** Scrape Facebook - Post (`GET /api/v1/scrape/facebook/post`) */
	post: (query: PosttuPaths["GET /api/v1/scrape/facebook/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/post"]["response"]>;
	/** Scrape Facebook - Transcript (`GET /api/v1/scrape/facebook/post/transcript`) */
	postTranscript: (query: PosttuPaths["GET /api/v1/scrape/facebook/post/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/post/transcript"]["response"]>;
	/** Scrape Facebook - Comments (`GET /api/v1/scrape/facebook/post/comments`) */
	postComments: (query?: PosttuPaths["GET /api/v1/scrape/facebook/post/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/post/comments"]["response"]>;
	/** Scrape Facebook - Comment Replies (`GET /api/v1/scrape/facebook/post/comment/replies`) */
	postCommentReplies: (query: PosttuPaths["GET /api/v1/scrape/facebook/post/comment/replies"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/post/comment/replies"]["response"]>;
	/** Scrape Facebook - Facebook Group Posts (`GET /api/v1/scrape/facebook/group/posts`) */
	groupPosts: (query?: PosttuPaths["GET /api/v1/scrape/facebook/group/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/group/posts"]["response"]>;
	/** Scrape Facebook Marketplace - Marketplace Location Search (`GET /api/v1/scrape/facebook/marketplace/location/search`) */
	marketplaceLocationSearch: (query: PosttuPaths["GET /api/v1/scrape/facebook/marketplace/location/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/marketplace/location/search"]["response"]>;
	/** Scrape Facebook Marketplace - Marketplace Search (`GET /api/v1/scrape/facebook/marketplace/search`) */
	marketplaceSearch: (query: PosttuPaths["GET /api/v1/scrape/facebook/marketplace/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/marketplace/search"]["response"]>;
	/** Scrape Facebook Marketplace - Marketplace Item (`GET /api/v1/scrape/facebook/marketplace/item`) */
	marketplaceItem: (query?: PosttuPaths["GET /api/v1/scrape/facebook/marketplace/item"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/marketplace/item"]["response"]>;
	/** Scrape Facebook Events - Search Events (`GET /api/v1/scrape/facebook/events/search`) */
	eventsSearch: (query: PosttuPaths["GET /api/v1/scrape/facebook/events/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/events/search"]["response"]>;
	/** Scrape Facebook Events - Events (`GET /api/v1/scrape/facebook/events`) */
	events: (query: PosttuPaths["GET /api/v1/scrape/facebook/events"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/events"]["response"]>;
	/** Scrape Facebook Events - Event Details (`GET /api/v1/scrape/facebook/event/details`) */
	eventDetails: (query?: PosttuPaths["GET /api/v1/scrape/facebook/event/details"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/event/details"]["response"]>;
	/** Scrape Facebook Ad Library - Ad Details (`GET /api/v1/scrape/facebook/adLibrary/ad`) */
	adLibraryAd: (query?: PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/ad"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/ad"]["response"]>;
	/** Scrape Facebook Ad Library - Ad Transcript (`GET /api/v1/scrape/facebook/adLibrary/ad/transcript`) */
	adLibraryAdTranscript: (query?: PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/ad/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/ad/transcript"]["response"]>;
	/** Scrape Facebook Ad Library - Search (`GET /api/v1/scrape/facebook/adLibrary/search/ads`) */
	adLibrarySearchAds: (query: PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/search/ads"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/search/ads"]["response"]>;
	/** Scrape Facebook Ad Library - Company Ads (`GET /api/v1/scrape/facebook/adLibrary/company/ads`) */
	adLibraryCompanyAds: (query?: PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/company/ads"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/company/ads"]["response"]>;
	/** Scrape Facebook Ad Library - Search for Companies (`GET /api/v1/scrape/facebook/adLibrary/search/companies`) */
	adLibrarySearchCompanies: (query: PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/search/companies"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/facebook/adLibrary/search/companies"]["response"]>;
}

export interface ScrapeGithubNamespace {
	/** Scrape GitHub - User (`GET /api/v1/scrape/github/user`) */
	user: (query?: PosttuPaths["GET /api/v1/scrape/github/user"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/user"]["response"]>;
	/** Scrape GitHub - Repositories (`GET /api/v1/scrape/github/user/repositories`) */
	userRepositories: (query?: PosttuPaths["GET /api/v1/scrape/github/user/repositories"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/user/repositories"]["response"]>;
	/** Scrape GitHub - Pull Requests (`GET /api/v1/scrape/github/user/pull-requests`) */
	userPullRequests: (query: PosttuPaths["GET /api/v1/scrape/github/user/pull-requests"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/user/pull-requests"]["response"]>;
	/** Scrape GitHub - Activity (`GET /api/v1/scrape/github/user/activity`) */
	userActivity: (query?: PosttuPaths["GET /api/v1/scrape/github/user/activity"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/user/activity"]["response"]>;
	/** Scrape GitHub - Followers (`GET /api/v1/scrape/github/user/followers`) */
	userFollowers: (query?: PosttuPaths["GET /api/v1/scrape/github/user/followers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/user/followers"]["response"]>;
	/** Scrape GitHub - Following (`GET /api/v1/scrape/github/user/following`) */
	userFollowing: (query?: PosttuPaths["GET /api/v1/scrape/github/user/following"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/user/following"]["response"]>;
	/** Scrape GitHub - Contributions (`GET /api/v1/scrape/github/user/contributions`) */
	userContributions: (query?: PosttuPaths["GET /api/v1/scrape/github/user/contributions"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/user/contributions"]["response"]>;
	/** Scrape GitHub - Repository (`GET /api/v1/scrape/github/repository`) */
	repository: (query: PosttuPaths["GET /api/v1/scrape/github/repository"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/repository"]["response"]>;
	/** Scrape GitHub - Trending Repositories (`GET /api/v1/scrape/github/trending/repositories`) */
	trendingRepositories: (query?: PosttuPaths["GET /api/v1/scrape/github/trending/repositories"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/trending/repositories"]["response"]>;
	/** Scrape GitHub - Trending Developers (`GET /api/v1/scrape/github/trending/developers`) */
	trendingDevelopers: (query?: PosttuPaths["GET /api/v1/scrape/github/trending/developers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/github/trending/developers"]["response"]>;
}

export interface ScrapeGoogleNamespace {
	/** Scrape Google Ad Library - Company Ads (`GET /api/v1/scrape/google/company/ads`) */
	companyAds: (query?: PosttuPaths["GET /api/v1/scrape/google/company/ads"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/google/company/ads"]["response"]>;
	/** Scrape Google Ad Library - Ad Details (`GET /api/v1/scrape/google/ad`) */
	ad: (query: PosttuPaths["GET /api/v1/scrape/google/ad"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/google/ad"]["response"]>;
	/** Scrape Google Ad Library - Advertiser Search (`GET /api/v1/scrape/google/adLibrary/advertisers/search`) */
	adLibraryAdvertisersSearch: (query: PosttuPaths["GET /api/v1/scrape/google/adLibrary/advertisers/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/google/adLibrary/advertisers/search"]["response"]>;
	/** Scrape Google - Search (`GET /api/v1/scrape/google/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/google/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/google/search"]["response"]>;
}

export interface ScrapeInstagramNamespace {
	/** Scrape Instagram - Profile (`GET /api/v1/scrape/instagram/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/instagram/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/profile"]["response"]>;
	/** Scrape Instagram - Basic Profile (`GET /api/v1/scrape/instagram/basic-profile`) */
	basicProfile: (query?: PosttuPaths["GET /api/v1/scrape/instagram/basic-profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/basic-profile"]["response"]>;
	/** Scrape Instagram - Posts (`GET /api/v1/scrape/instagram/user/posts`) */
	userPosts: (query: PosttuPaths["GET /api/v1/scrape/instagram/user/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/user/posts"]["response"]>;
	/** Scrape Instagram - Reels (`GET /api/v1/scrape/instagram/user/reels`) */
	userReels: (query?: PosttuPaths["GET /api/v1/scrape/instagram/user/reels"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/user/reels"]["response"]>;
	/** Scrape Instagram - Post/Reel Info (`GET /api/v1/scrape/instagram/post`) */
	post: (query: PosttuPaths["GET /api/v1/scrape/instagram/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/post"]["response"]>;
	/** Scrape Instagram - Transcript (`GET /api/v1/scrape/instagram/media/transcript`) */
	mediaTranscript: (query: PosttuPaths["GET /api/v1/scrape/instagram/media/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/media/transcript"]["response"]>;
	/** Scrape Instagram - Search Hashtag Posts (`GET /api/v1/scrape/instagram/search/hashtag`) */
	searchHashtag: (query: PosttuPaths["GET /api/v1/scrape/instagram/search/hashtag"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/search/hashtag"]["response"]>;
	/** Scrape Instagram - Search Instagram Profiles (`GET /api/v1/scrape/instagram/search/profiles`) */
	searchProfiles: (query: PosttuPaths["GET /api/v1/scrape/instagram/search/profiles"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/search/profiles"]["response"]>;
	/** Scrape Instagram - Search Reels (`GET /api/v1/scrape/instagram/reels/search`) */
	reelsSearch: (query: PosttuPaths["GET /api/v1/scrape/instagram/reels/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/reels/search"]["response"]>;
	/** Scrape Instagram - Get Reels By Audio Id (`GET /api/v1/scrape/instagram/audio/reels`) */
	audioReels: (query: PosttuPaths["GET /api/v1/scrape/instagram/audio/reels"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/audio/reels"]["response"]>;
	/** Scrape Instagram - Trending Reels (`GET /api/v1/scrape/instagram/reels/trending`) */
	reelsTrending: (options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/reels/trending"]["response"]>;
	/** Scrape Instagram - Comments (`GET /api/v1/scrape/instagram/post/comments`) */
	postComments: (query: PosttuPaths["GET /api/v1/scrape/instagram/post/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/post/comments"]["response"]>;
	/** Scrape Instagram - Story Highlights (`GET /api/v1/scrape/instagram/user/highlights`) */
	userHighlights: (query?: PosttuPaths["GET /api/v1/scrape/instagram/user/highlights"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/user/highlights"]["response"]>;
	/** Scrape Instagram - Highlights Details (`GET /api/v1/scrape/instagram/user/highlight/detail`) */
	userHighlightDetail: (query?: PosttuPaths["GET /api/v1/scrape/instagram/user/highlight/detail"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/user/highlight/detail"]["response"]>;
	/** Scrape Instagram - Embed HTML (`GET /api/v1/scrape/instagram/user/embed`) */
	userEmbed: (query: PosttuPaths["GET /api/v1/scrape/instagram/user/embed"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/instagram/user/embed"]["response"]>;
}

export interface ScrapeKickNamespace {
	/** Scrape Kick - Clip (`GET /api/v1/scrape/kick/clip`) */
	clip: (query: PosttuPaths["GET /api/v1/scrape/kick/clip"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/kick/clip"]["response"]>;
}

export interface ScrapeKwaiNamespace {
	/** Scrape Kwai - Profile (`GET /api/v1/scrape/kwai/profile`) */
	profile: (query?: PosttuPaths["GET /api/v1/scrape/kwai/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/kwai/profile"]["response"]>;
	/** Scrape Kwai - User Posts (`GET /api/v1/scrape/kwai/user/posts`) */
	userPosts: (query?: PosttuPaths["GET /api/v1/scrape/kwai/user/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/kwai/user/posts"]["response"]>;
	/** Scrape Kwai - Post (`GET /api/v1/scrape/kwai/post`) */
	post: (query?: PosttuPaths["GET /api/v1/scrape/kwai/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/kwai/post"]["response"]>;
}

export interface ScrapeLinkedinNamespace {
	/** Scrape LinkedIn - Person's Profile (`GET /api/v1/scrape/linkedin/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/linkedin/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/profile"]["response"]>;
	/** Scrape LinkedIn - Company Page (`GET /api/v1/scrape/linkedin/company`) */
	company: (query: PosttuPaths["GET /api/v1/scrape/linkedin/company"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/company"]["response"]>;
	/** Scrape LinkedIn - Company Posts (`GET /api/v1/scrape/linkedin/company/posts`) */
	companyPosts: (query: PosttuPaths["GET /api/v1/scrape/linkedin/company/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/company/posts"]["response"]>;
	/** Scrape LinkedIn - Search Posts (`GET /api/v1/scrape/linkedin/search/posts`) */
	searchPosts: (query: PosttuPaths["GET /api/v1/scrape/linkedin/search/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/search/posts"]["response"]>;
	/** Scrape LinkedIn - Post (`GET /api/v1/scrape/linkedin/post`) */
	post: (query: PosttuPaths["GET /api/v1/scrape/linkedin/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/post"]["response"]>;
	/** Scrape LinkedIn - Post Transcript (`GET /api/v1/scrape/linkedin/post/transcript`) */
	postTranscript: (query: PosttuPaths["GET /api/v1/scrape/linkedin/post/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/post/transcript"]["response"]>;
	/** Scrape LinkedIn Ad Library - Search Ads (`GET /api/v1/scrape/linkedin/ads/search`) */
	adsSearch: (query?: PosttuPaths["GET /api/v1/scrape/linkedin/ads/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/ads/search"]["response"]>;
	/** Scrape LinkedIn Ad Library - Ad Details (`GET /api/v1/scrape/linkedin/ad`) */
	ad: (query: PosttuPaths["GET /api/v1/scrape/linkedin/ad"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkedin/ad"]["response"]>;
}

export interface ScrapePinterestNamespace {
	/** Scrape Pinterest - Search (`GET /api/v1/scrape/pinterest/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/pinterest/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/pinterest/search"]["response"]>;
	/** Scrape Pinterest - Pin (`GET /api/v1/scrape/pinterest/pin`) */
	pin: (query: PosttuPaths["GET /api/v1/scrape/pinterest/pin"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/pinterest/pin"]["response"]>;
	/** Scrape Pinterest - User Boards (`GET /api/v1/scrape/pinterest/user/boards`) */
	userBoards: (query: PosttuPaths["GET /api/v1/scrape/pinterest/user/boards"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/pinterest/user/boards"]["response"]>;
	/** Scrape Pinterest - Board (`GET /api/v1/scrape/pinterest/board`) */
	board: (query: PosttuPaths["GET /api/v1/scrape/pinterest/board"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/pinterest/board"]["response"]>;
}

export interface ScrapeRedditNamespace {
	/** Scrape Reddit - Subreddit Details (`GET /api/v1/scrape/reddit/subreddit/details`) */
	subredditDetails: (query?: PosttuPaths["GET /api/v1/scrape/reddit/subreddit/details"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/reddit/subreddit/details"]["response"]>;
	/** Scrape Reddit - Subreddit Posts (`GET /api/v1/scrape/reddit/subreddit`) */
	subreddit: (query: PosttuPaths["GET /api/v1/scrape/reddit/subreddit"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/reddit/subreddit"]["response"]>;
	/** Scrape Reddit - Subreddit Search (`GET /api/v1/scrape/reddit/subreddit/search`) */
	subredditSearch: (query: PosttuPaths["GET /api/v1/scrape/reddit/subreddit/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/reddit/subreddit/search"]["response"]>;
	/** Scrape Reddit - Post Comments (`GET /api/v1/scrape/reddit/post/comments`) */
	postComments: (query: PosttuPaths["GET /api/v1/scrape/reddit/post/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/reddit/post/comments"]["response"]>;
	/** Scrape Reddit - Post Transcript (`GET /api/v1/scrape/reddit/post/transcript`) */
	postTranscript: (query: PosttuPaths["GET /api/v1/scrape/reddit/post/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/reddit/post/transcript"]["response"]>;
	/** Scrape Reddit - Search (`GET /api/v1/scrape/reddit/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/reddit/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/reddit/search"]["response"]>;
}

export interface ScrapeRumbleNamespace {
	/** Scrape Rumble - Search (`GET /api/v1/scrape/rumble/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/rumble/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/rumble/search"]["response"]>;
	/** Scrape Rumble - Channel Videos (`GET /api/v1/scrape/rumble/channel/videos`) */
	channelVideos: (query?: PosttuPaths["GET /api/v1/scrape/rumble/channel/videos"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/rumble/channel/videos"]["response"]>;
	/** Scrape Rumble - Video (`GET /api/v1/scrape/rumble/video`) */
	video: (query: PosttuPaths["GET /api/v1/scrape/rumble/video"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/rumble/video"]["response"]>;
	/** Scrape Rumble - Transcript (`GET /api/v1/scrape/rumble/video/transcript`) */
	videoTranscript: (query: PosttuPaths["GET /api/v1/scrape/rumble/video/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/rumble/video/transcript"]["response"]>;
	/** Scrape Rumble - Comments (`GET /api/v1/scrape/rumble/video/comments`) */
	videoComments: (query: PosttuPaths["GET /api/v1/scrape/rumble/video/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/rumble/video/comments"]["response"]>;
}

export interface ScrapeSnapchatNamespace {
	/** Scrape Snapchat - User Profile (`GET /api/v1/scrape/snapchat/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/snapchat/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/snapchat/profile"]["response"]>;
	/** Scrape Snapchat - Spotlight by Link (`GET /api/v1/scrape/snapchat/spotlight`) */
	spotlight: (query: PosttuPaths["GET /api/v1/scrape/snapchat/spotlight"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/snapchat/spotlight"]["response"]>;
	/** Scrape Snapchat - Spotlight Comments by Link (`GET /api/v1/scrape/snapchat/spotlight/comments`) */
	spotlightComments: (query: PosttuPaths["GET /api/v1/scrape/snapchat/spotlight/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/snapchat/spotlight/comments"]["response"]>;
}

export interface ScrapeSoundcloudNamespace {
	/** Scrape SoundCloud - Artist (`GET /api/v1/scrape/soundcloud/artist`) */
	artist: (query?: PosttuPaths["GET /api/v1/scrape/soundcloud/artist"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/soundcloud/artist"]["response"]>;
	/** Scrape SoundCloud - Artist Tracks (`GET /api/v1/scrape/soundcloud/artist/tracks`) */
	artistTracks: (query?: PosttuPaths["GET /api/v1/scrape/soundcloud/artist/tracks"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/soundcloud/artist/tracks"]["response"]>;
	/** Scrape SoundCloud - Track (`GET /api/v1/scrape/soundcloud/track`) */
	track: (query: PosttuPaths["GET /api/v1/scrape/soundcloud/track"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/soundcloud/track"]["response"]>;
}

export interface ScrapeSpotifyNamespace {
	/** Scrape Spotify - Artist (`GET /api/v1/scrape/spotify/artist`) */
	artist: (query?: PosttuPaths["GET /api/v1/scrape/spotify/artist"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/spotify/artist"]["response"]>;
	/** Scrape Spotify - Track (`GET /api/v1/scrape/spotify/track`) */
	track: (query?: PosttuPaths["GET /api/v1/scrape/spotify/track"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/spotify/track"]["response"]>;
	/** Scrape Spotify - Album (`GET /api/v1/scrape/spotify/album`) */
	album: (query?: PosttuPaths["GET /api/v1/scrape/spotify/album"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/spotify/album"]["response"]>;
	/** Scrape Spotify - Search (`GET /api/v1/scrape/spotify/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/spotify/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/spotify/search"]["response"]>;
	/** Scrape Spotify - Podcast (`GET /api/v1/scrape/spotify/podcast`) */
	podcast: (query?: PosttuPaths["GET /api/v1/scrape/spotify/podcast"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/spotify/podcast"]["response"]>;
	/** Scrape Spotify - Podcast Episodes (`GET /api/v1/scrape/spotify/podcast/episodes`) */
	podcastEpisodes: (query?: PosttuPaths["GET /api/v1/scrape/spotify/podcast/episodes"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/spotify/podcast/episodes"]["response"]>;
}

export interface ScrapeThreadsNamespace {
	/** Scrape Threads - Profile (`GET /api/v1/scrape/threads/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/threads/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/threads/profile"]["response"]>;
	/** Scrape Threads - Posts (`GET /api/v1/scrape/threads/user/posts`) */
	userPosts: (query: PosttuPaths["GET /api/v1/scrape/threads/user/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/threads/user/posts"]["response"]>;
	/** Scrape Threads - Post (`GET /api/v1/scrape/threads/post`) */
	post: (query: PosttuPaths["GET /api/v1/scrape/threads/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/threads/post"]["response"]>;
	/** Scrape Threads - Search by Keyword (`GET /api/v1/scrape/threads/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/threads/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/threads/search"]["response"]>;
	/** Scrape Threads - Search Users (`GET /api/v1/scrape/threads/search/users`) */
	searchUsers: (query: PosttuPaths["GET /api/v1/scrape/threads/search/users"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/threads/search/users"]["response"]>;
}

export interface ScrapeTiktokNamespace {
	/** Scrape TikTok - Profile (`GET /api/v1/scrape/tiktok/profile`) */
	profile: (query?: PosttuPaths["GET /api/v1/scrape/tiktok/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/profile"]["response"]>;
	/** Scrape TikTok - Profile Region (`GET /api/v1/scrape/tiktok/profile/region`) */
	profileRegion: (query: PosttuPaths["GET /api/v1/scrape/tiktok/profile/region"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/profile/region"]["response"]>;
	/** Scrape TikTok - User's Audience Demographics (`GET /api/v1/scrape/tiktok/user/audience`) */
	userAudience: (query: PosttuPaths["GET /api/v1/scrape/tiktok/user/audience"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/user/audience"]["response"]>;
	/** Scrape TikTok - Profile Videos (`GET /api/v1/scrape/tiktok/profile/videos`) */
	profileVideos: (query: PosttuPaths["GET /api/v1/scrape/tiktok/profile/videos"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/profile/videos"]["response"]>;
	/** Scrape TikTok - Video Info (`GET /api/v1/scrape/tiktok/video`) */
	video: (query: PosttuPaths["GET /api/v1/scrape/tiktok/video"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/video"]["response"]>;
	/** Scrape TikTok - Transcript (`GET /api/v1/scrape/tiktok/video/transcript`) */
	videoTranscript: (query: PosttuPaths["GET /api/v1/scrape/tiktok/video/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/video/transcript"]["response"]>;
	/** Scrape TikTok - Live (`GET /api/v1/scrape/tiktok/user/live`) */
	userLive: (query: PosttuPaths["GET /api/v1/scrape/tiktok/user/live"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/user/live"]["response"]>;
	/** Scrape TikTok - Live Info (`GET /api/v1/scrape/tiktok/live`) */
	live: (query: PosttuPaths["GET /api/v1/scrape/tiktok/live"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/live"]["response"]>;
	/** Scrape TikTok - Comments (`GET /api/v1/scrape/tiktok/video/comments`) */
	videoComments: (query: PosttuPaths["GET /api/v1/scrape/tiktok/video/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/video/comments"]["response"]>;
	/** Scrape TikTok - Comment Replies (`GET /api/v1/scrape/tiktok/video/comment/replies`) */
	videoCommentReplies: (query: PosttuPaths["GET /api/v1/scrape/tiktok/video/comment/replies"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/video/comment/replies"]["response"]>;
	/** Scrape TikTok - Following (`GET /api/v1/scrape/tiktok/user/following`) */
	userFollowing: (query: PosttuPaths["GET /api/v1/scrape/tiktok/user/following"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/user/following"]["response"]>;
	/** Scrape TikTok - Followers (`GET /api/v1/scrape/tiktok/user/followers`) */
	userFollowers: (query?: PosttuPaths["GET /api/v1/scrape/tiktok/user/followers"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/user/followers"]["response"]>;
	/** Scrape TikTok - Search Users (`GET /api/v1/scrape/tiktok/search/users`) */
	searchUsers: (query: PosttuPaths["GET /api/v1/scrape/tiktok/search/users"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/search/users"]["response"]>;
	/** Scrape TikTok - Search Suggestions (`GET /api/v1/scrape/tiktok/search/suggestions`) */
	searchSuggestions: (query: PosttuPaths["GET /api/v1/scrape/tiktok/search/suggestions"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/search/suggestions"]["response"]>;
	/** Scrape TikTok - Search by Hashtag (`GET /api/v1/scrape/tiktok/search/hashtag`) */
	searchHashtag: (query: PosttuPaths["GET /api/v1/scrape/tiktok/search/hashtag"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/search/hashtag"]["response"]>;
	/** Scrape TikTok - Search by Keyword (`GET /api/v1/scrape/tiktok/search/keyword`) */
	searchKeyword: (query: PosttuPaths["GET /api/v1/scrape/tiktok/search/keyword"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/search/keyword"]["response"]>;
	/** Scrape TikTok - Top Search (`GET /api/v1/scrape/tiktok/search/top`) */
	searchTop: (query: PosttuPaths["GET /api/v1/scrape/tiktok/search/top"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/search/top"]["response"]>;
	/** Scrape TikTok - Get popular creators (`GET /api/v1/scrape/tiktok/creators/popular`) */
	creatorsPopular: (query?: PosttuPaths["GET /api/v1/scrape/tiktok/creators/popular"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/creators/popular"]["response"]>;
	/** Scrape TikTok - Get Song Details (`GET /api/v1/scrape/tiktok/song`) */
	song: (query: PosttuPaths["GET /api/v1/scrape/tiktok/song"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/song"]["response"]>;
	/** Scrape TikTok - TikToks using Song (`GET /api/v1/scrape/tiktok/song/videos`) */
	songVideos: (query?: PosttuPaths["GET /api/v1/scrape/tiktok/song/videos"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/song/videos"]["response"]>;
	/** Scrape TikTok - Trending Feed (`GET /api/v1/scrape/tiktok/get-trending-feed`) */
	getTrendingFeed: (query: PosttuPaths["GET /api/v1/scrape/tiktok/get-trending-feed"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/get-trending-feed"]["response"]>;
	/** Scrape TikTok Shop - Shop Search (`GET /api/v1/scrape/tiktok/shop/search`) */
	shopSearch: (query: PosttuPaths["GET /api/v1/scrape/tiktok/shop/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/shop/search"]["response"]>;
	/** Scrape TikTok Shop - Shop Products (`GET /api/v1/scrape/tiktok/shop/products`) */
	shopProducts: (query: PosttuPaths["GET /api/v1/scrape/tiktok/shop/products"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/shop/products"]["response"]>;
	/** Scrape TikTok Shop - Product Details (`GET /api/v1/scrape/tiktok/product`) */
	product: (query: PosttuPaths["GET /api/v1/scrape/tiktok/product"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/product"]["response"]>;
	/** Scrape TikTok Shop - Product Reviews (`GET /api/v1/scrape/tiktok/shop/product/reviews`) */
	shopProductReviews: (query?: PosttuPaths["GET /api/v1/scrape/tiktok/shop/product/reviews"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/shop/product/reviews"]["response"]>;
	/** Scrape TikTok Shop - User Showcase (`GET /api/v1/scrape/tiktok/user/showcase`) */
	userShowcase: (query: PosttuPaths["GET /api/v1/scrape/tiktok/user/showcase"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/user/showcase"]["response"]>;
	/** Scrape TikTok Ad Library - Ad Library Search (`GET /api/v1/scrape/tiktok/ad-library/search`) */
	adLibrarySearch: (query?: PosttuPaths["GET /api/v1/scrape/tiktok/ad-library/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/ad-library/search"]["response"]>;
	/** Scrape TikTok Ad Library - Ad Library Ad (`GET /api/v1/scrape/tiktok/ad-library/ad`) */
	adLibraryAd: (query: PosttuPaths["GET /api/v1/scrape/tiktok/ad-library/ad"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/tiktok/ad-library/ad"]["response"]>;
}

export interface ScrapeTruthsocialNamespace {
	/** Scrape Truth Social - Profile (`GET /api/v1/scrape/truthsocial/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/truthsocial/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/truthsocial/profile"]["response"]>;
	/** Scrape Truth Social - User Posts (`GET /api/v1/scrape/truthsocial/user/posts`) */
	userPosts: (query?: PosttuPaths["GET /api/v1/scrape/truthsocial/user/posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/truthsocial/user/posts"]["response"]>;
	/** Scrape Truth Social - Post (`GET /api/v1/scrape/truthsocial/post`) */
	post: (query: PosttuPaths["GET /api/v1/scrape/truthsocial/post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/truthsocial/post"]["response"]>;
}

export interface ScrapeTwitchNamespace {
	/** Scrape Twitch - Profile (`GET /api/v1/scrape/twitch/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/twitch/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitch/profile"]["response"]>;
	/** Scrape Twitch - User Videos (`GET /api/v1/scrape/twitch/user/videos`) */
	userVideos: (query: PosttuPaths["GET /api/v1/scrape/twitch/user/videos"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitch/user/videos"]["response"]>;
	/** Scrape Twitch - User Schedule (`GET /api/v1/scrape/twitch/user/schedule`) */
	userSchedule: (query: PosttuPaths["GET /api/v1/scrape/twitch/user/schedule"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitch/user/schedule"]["response"]>;
	/** Scrape Twitch - Clip (`GET /api/v1/scrape/twitch/clip`) */
	clip: (query: PosttuPaths["GET /api/v1/scrape/twitch/clip"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitch/clip"]["response"]>;
}

export interface ScrapeTwitterNamespace {
	/** Scrape Twitter - Profile (`GET /api/v1/scrape/twitter/profile`) */
	profile: (query: PosttuPaths["GET /api/v1/scrape/twitter/profile"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitter/profile"]["response"]>;
	/** Scrape Twitter - User Tweets (`GET /api/v1/scrape/twitter/user-tweets`) */
	userTweets: (query: PosttuPaths["GET /api/v1/scrape/twitter/user-tweets"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitter/user-tweets"]["response"]>;
	/** Scrape Twitter - Tweet Details (`GET /api/v1/scrape/twitter/tweet`) */
	tweet: (query: PosttuPaths["GET /api/v1/scrape/twitter/tweet"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitter/tweet"]["response"]>;
	/** Scrape Twitter - Transcript (`GET /api/v1/scrape/twitter/tweet/transcript`) */
	tweetTranscript: (query: PosttuPaths["GET /api/v1/scrape/twitter/tweet/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitter/tweet/transcript"]["response"]>;
	/** Scrape Twitter - Community (`GET /api/v1/scrape/twitter/community`) */
	community: (query: PosttuPaths["GET /api/v1/scrape/twitter/community"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitter/community"]["response"]>;
	/** Scrape Twitter - Community Tweets (`GET /api/v1/scrape/twitter/community/tweets`) */
	communityTweets: (query: PosttuPaths["GET /api/v1/scrape/twitter/community/tweets"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/twitter/community/tweets"]["response"]>;
}

export interface ScrapeYoutubeNamespace {
	/** Scrape YouTube - Channel Details (`GET /api/v1/scrape/youtube/channel`) */
	channel: (query?: PosttuPaths["GET /api/v1/scrape/youtube/channel"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/channel"]["response"]>;
	/** Scrape YouTube - Channel Videos (`GET /api/v1/scrape/youtube/channel-videos`) */
	channelVideos: (query?: PosttuPaths["GET /api/v1/scrape/youtube/channel-videos"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/channel-videos"]["response"]>;
	/** Scrape YouTube - Channel Playlists (`GET /api/v1/scrape/youtube/channel/playlists`) */
	channelPlaylists: (query?: PosttuPaths["GET /api/v1/scrape/youtube/channel/playlists"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/channel/playlists"]["response"]>;
	/** Scrape YouTube - Channel Lives (`GET /api/v1/scrape/youtube/channel/lives`) */
	channelLives: (query?: PosttuPaths["GET /api/v1/scrape/youtube/channel/lives"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/channel/lives"]["response"]>;
	/** Scrape YouTube - Channel Community Posts (`GET /api/v1/scrape/youtube/channel/community-posts`) */
	channelCommunityPosts: (query?: PosttuPaths["GET /api/v1/scrape/youtube/channel/community-posts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/channel/community-posts"]["response"]>;
	/** Scrape YouTube - Channel Shorts (`GET /api/v1/scrape/youtube/channel/shorts`) */
	channelShorts: (query?: PosttuPaths["GET /api/v1/scrape/youtube/channel/shorts"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/channel/shorts"]["response"]>;
	/** Scrape YouTube - Video/Short Details (`GET /api/v1/scrape/youtube/video`) */
	video: (query: PosttuPaths["GET /api/v1/scrape/youtube/video"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/video"]["response"]>;
	/** Scrape YouTube - Transcript (`GET /api/v1/scrape/youtube/video/transcript`) */
	videoTranscript: (query: PosttuPaths["GET /api/v1/scrape/youtube/video/transcript"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/video/transcript"]["response"]>;
	/** Scrape YouTube - Video Sponsors (`GET /api/v1/scrape/youtube/video/sponsors`) */
	videoSponsors: (query: PosttuPaths["GET /api/v1/scrape/youtube/video/sponsors"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/video/sponsors"]["response"]>;
	/** Scrape YouTube - Search (`GET /api/v1/scrape/youtube/search`) */
	search: (query: PosttuPaths["GET /api/v1/scrape/youtube/search"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/search"]["response"]>;
	/** Scrape YouTube - Search by Hashtag (`GET /api/v1/scrape/youtube/search/hashtag`) */
	searchHashtag: (query: PosttuPaths["GET /api/v1/scrape/youtube/search/hashtag"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/search/hashtag"]["response"]>;
	/** Scrape YouTube - Comments (`GET /api/v1/scrape/youtube/video/comments`) */
	videoComments: (query: PosttuPaths["GET /api/v1/scrape/youtube/video/comments"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/video/comments"]["response"]>;
	/** Scrape YouTube - Comment Replies (`GET /api/v1/scrape/youtube/video/comment/replies`) */
	videoCommentReplies: (query: PosttuPaths["GET /api/v1/scrape/youtube/video/comment/replies"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/video/comment/replies"]["response"]>;
	/** Scrape YouTube - Trending Shorts (`GET /api/v1/scrape/youtube/shorts/trending`) */
	shortsTrending: (options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/shorts/trending"]["response"]>;
	/** Scrape YouTube - Playlist (`GET /api/v1/scrape/youtube/playlist`) */
	playlist: (query: PosttuPaths["GET /api/v1/scrape/youtube/playlist"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/playlist"]["response"]>;
	/** Scrape YouTube - Community Post Details (`GET /api/v1/scrape/youtube/community-post`) */
	communityPost: (query: PosttuPaths["GET /api/v1/scrape/youtube/community-post"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/youtube/community-post"]["response"]>;
}

export interface ScrapeNamespace {
	amazon: ScrapeAmazonNamespace;
	appleMusic: ScrapeAppleMusicNamespace;
	bluesky: ScrapeBlueskyNamespace;
	facebook: ScrapeFacebookNamespace;
	github: ScrapeGithubNamespace;
	google: ScrapeGoogleNamespace;
	instagram: ScrapeInstagramNamespace;
	kick: ScrapeKickNamespace;
	kwai: ScrapeKwaiNamespace;
	linkedin: ScrapeLinkedinNamespace;
	pinterest: ScrapePinterestNamespace;
	reddit: ScrapeRedditNamespace;
	rumble: ScrapeRumbleNamespace;
	snapchat: ScrapeSnapchatNamespace;
	soundcloud: ScrapeSoundcloudNamespace;
	spotify: ScrapeSpotifyNamespace;
	threads: ScrapeThreadsNamespace;
	tiktok: ScrapeTiktokNamespace;
	truthsocial: ScrapeTruthsocialNamespace;
	twitch: ScrapeTwitchNamespace;
	twitter: ScrapeTwitterNamespace;
	youtube: ScrapeYoutubeNamespace;
	/** Scrape Linktree - Linktree page (`GET /api/v1/scrape/linktree`) */
	linktree: (query: PosttuPaths["GET /api/v1/scrape/linktree"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linktree"]["response"]>;
	/** Scrape Komi - Komi page (`GET /api/v1/scrape/komi`) */
	komi: (query: PosttuPaths["GET /api/v1/scrape/komi"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/komi"]["response"]>;
	/** Scrape Pillar - Pillar page (`GET /api/v1/scrape/pillar`) */
	pillar: (query: PosttuPaths["GET /api/v1/scrape/pillar"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/pillar"]["response"]>;
	/** Scrape Linkbio - Linkbio page (`GET /api/v1/scrape/linkbio`) */
	linkbio: (query: PosttuPaths["GET /api/v1/scrape/linkbio"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkbio"]["response"]>;
	/** Scrape Linkme - Profile (`GET /api/v1/scrape/linkme`) */
	linkme: (query: PosttuPaths["GET /api/v1/scrape/linkme"]["query"], options?: PosttuRequestOptions) => Promise<PosttuPaths["GET /api/v1/scrape/linkme"]["response"]>;
}

export interface PosttuNamespaces {
	posts: PostsNamespace;
	calendar: CalendarNamespace;
	media: MediaNamespace;
	tags: TagsNamespace;
	inbox: InboxNamespace;
	broadcasts: BroadcastsNamespace;
	listening: ListeningNamespace;
	automations: AutomationsNamespace;
	clipper: ClipperNamespace;
	webhooks: WebhooksNamespace;
	workflows: WorkflowsNamespace;
	profile: ProfileNamespace;
	onlyfans: OnlyfansNamespace;
	fansly: FanslyNamespace;
	fanvue: FanvueNamespace;
	twitter: TwitterNamespace;
	instagram: InstagramNamespace;
	linkedin: LinkedinNamespace;
	tiktok: TiktokNamespace;
	youtube: YoutubeNamespace;
	threads: ThreadsNamespace;
	bluesky: BlueskyNamespace;
	facebook: FacebookNamespace;
	pinterest: PinterestNamespace;
	reddit: RedditNamespace;
	snapchat: SnapchatNamespace;
	mastodon: MastodonNamespace;
	googleBusiness: GoogleBusinessNamespace;
	redgifs: RedgifsNamespace;
	scrape: ScrapeNamespace;
}

export function createPosttuNamespaces(exec: RawRequestExecutor): PosttuNamespaces {
	return {
		posts: {
			list: (body, options) => exec({ method: "POST", path: "/api/v1/posts", body: body ?? {}, options }),
			create: (body, options) => exec({ method: "POST", path: "/api/v1/posts/create", body, options }),
			get: (id, options) => exec({ method: "GET", path: "/api/v1/posts/{id}", params: { id }, options }),
			update: (id, body, options) => exec({ method: "PATCH", path: "/api/v1/posts/{id}", params: { id }, body: body ?? {}, options }),
			delete: (id, options) => exec({ method: "DELETE", path: "/api/v1/posts/{id}", params: { id }, options }),
			updatePost: (body, options) => exec({ method: "POST", path: "/api/v1/posts/update", body, options }),
			approve: (body, options) => exec({ method: "POST", path: "/api/v1/posts/approve", body, options }),
			reject: (body, options) => exec({ method: "POST", path: "/api/v1/posts/reject", body, options }),
			draft: (body, options) => exec({ method: "PATCH", path: "/api/v1/posts/draft", body, options }),
			bulk: (body, options) => exec({ method: "POST", path: "/api/v1/posts/bulk", body, options }),
			bulkStatus: (query, options) => exec({ method: "GET", path: "/api/v1/posts/bulk/status", query, options }),
		},
		calendar: {
			list: (body, options) => exec({ method: "POST", path: "/api/v1/calendar", body: body ?? {}, options }),
		},
		media: {
			upload: (body, options) => exec({ method: "POST", path: "/api/media/upload", body, options }),
			list: (query, options) => exec({ method: "GET", path: "/api/media", query, options }),
			status: (id, options) => exec({ method: "GET", path: "/api/media/{id}/status", params: { id }, options }),
			finalize: (body, options) => exec({ method: "POST", path: "/api/v1/media/finalize", body, options }),
		},
		tags: {
			list: (query, options) => exec({ method: "GET", path: "/api/v1/tags", query, options }),
			create: (body, options) => exec({ method: "POST", path: "/api/v1/tags", body, options }),
			update: (id, body, options) => exec({ method: "PATCH", path: "/api/v1/tags/{id}", params: { id }, body, options }),
			delete: (id, options) => exec({ method: "DELETE", path: "/api/v1/tags/{id}", params: { id }, options }),
			updateItem: (body, options) => exec({ method: "PATCH", path: "/api/v1/tags/item", body, options }),
		},
		inbox: {
			search: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/search", body, options }),
			list: (query, options) => exec({ method: "GET", path: "/api/v1/inbox", query, options }),
			markRead: (body, options) => exec({ method: "PATCH", path: "/api/v1/inbox/mark-read", body, options }),
			updatePin: (body, options) => exec({ method: "PATCH", path: "/api/v1/inbox/update-pin", body, options }),
			updatePriority: (body, options) => exec({ method: "PATCH", path: "/api/v1/inbox/update-priority", body, options }),
			updateArchived: (body, options) => exec({ method: "PATCH", path: "/api/v1/inbox/update-archived", body, options }),
			sendComment: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/send-comment", body, options }),
			sendMessage: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/send-message", body, options }),
			messageHistory: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/message-history", body, options }),
			deleteItem: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/delete-item", body, options }),
			hideItem: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/hide-item", body, options }),
			reportItem: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/report-item", body, options }),
			likeItem: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/like-item", body: body ?? {}, options }),
			unlikeItem: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/unlike-item", body: body ?? {}, options }),
		},
		broadcasts: {
			create: (body, options) => exec({ method: "POST", path: "/api/v1/broadcasts", body, options }),
			list: (query, options) => exec({ method: "GET", path: "/api/v1/broadcasts/list", query, options }),
			progress: (query, options) => exec({ method: "GET", path: "/api/v1/broadcasts/progress", query, options }),
			cancel: (body, options) => exec({ method: "POST", path: "/api/v1/broadcasts/cancel", body, options }),
			edit: (body, options) => exec({ method: "POST", path: "/api/v1/broadcasts/edit", body, options }),
			resume: (body, options) => exec({ method: "POST", path: "/api/v1/broadcasts/resume", body, options }),
			retryFailed: (body, options) => exec({ method: "POST", path: "/api/v1/broadcasts/retry-failed", body, options }),
		},
		listening: {
			listKeywords: (options) => exec({ method: "GET", path: "/api/v1/inbox/listening/keywords", options }),
			createKeyword: (body, options) => exec({ method: "POST", path: "/api/v1/inbox/listening/keywords", body, options }),
			getKeyword: (id, options) => exec({ method: "GET", path: "/api/v1/inbox/listening/keywords/{id}", params: { id }, options }),
			updateKeyword: (id, body, options) => exec({ method: "PATCH", path: "/api/v1/inbox/listening/keywords/{id}", params: { id }, body: body ?? {}, options }),
			deleteKeyword: (id, options) => exec({ method: "DELETE", path: "/api/v1/inbox/listening/keywords/{id}", params: { id }, options }),
			analytics: (query, options) => exec({ method: "GET", path: "/api/v1/inbox/listening/analytics", query, options }),
		},
		automations: {
			listTemplates: (query, options) => exec({ method: "GET", path: "/api/v1/automations/templates", query, options }),
			list: (query, options) => exec({ method: "GET", path: "/api/v1/automations", query, options }),
			create: (body, options) => exec({ method: "POST", path: "/api/v1/automations", body, options }),
			get: (id, options) => exec({ method: "GET", path: "/api/v1/automations/{id}", params: { id }, options }),
			update: (id, body, options) => exec({ method: "PATCH", path: "/api/v1/automations/{id}", params: { id }, body: body ?? {}, options }),
			delete: (id, options) => exec({ method: "DELETE", path: "/api/v1/automations/{id}", params: { id }, options }),
			setActive: (id, body, options) => exec({ method: "POST", path: "/api/v1/automations/{id}/active", params: { id }, body, options }),
			convertToDag: (id, body, options) => exec({ method: "POST", path: "/api/v1/automations/{id}/convert-to-dag", params: { id }, body: body ?? {}, options }),
			dryRun: (id, body, options) => exec({ method: "POST", path: "/api/v1/automations/{id}/dry-run", params: { id }, body: body ?? {}, options }),
			attachPosts: (id, body, options) => exec({ method: "POST", path: "/api/v1/automations/{id}/posts", params: { id }, body, options }),
		},
		clipper: {
			capabilities: (options) => exec({ method: "GET", path: "/api/v1/clipper/capabilities", options }),
			listSources: (query, options) => exec({ method: "GET", path: "/api/v1/clipper/sources", query, options }),
			listProjects: (query, options) => exec({ method: "GET", path: "/api/v1/clipper/projects", query, options }),
			start: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects", body, options }),
			getProject: (projectId, options) => exec({ method: "GET", path: "/api/v1/clipper/projects/{projectId}", params: { projectId }, options }),
			deleteProject: (projectId, body, options) => exec({ method: "DELETE", path: "/api/v1/clipper/projects/{projectId}", params: { projectId }, body, options }),
			readExcerpt: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/excerpts", params: { projectId }, body: body ?? {}, options }),
			listPresets: (query, options) => exec({ method: "GET", path: "/api/v1/clipper/presets", query, options }),
			getOperation: (operationId, options) => exec({ method: "GET", path: "/api/v1/clipper/operations/{operationId}", params: { operationId }, options }),
			findOperation: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/operations/lookup", body, options }),
			editProject: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/edits", params: { projectId }, body, options }),
			renderCut: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/renders", params: { projectId }, body, options }),
			cancelJob: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/cancel", params: { projectId }, body, options }),
			previewDeletion: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/deletion-preview", params: { projectId }, body, options }),
			exportTranscript: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/exports", params: { projectId }, body, options }),
			readExport: (exportId, query, options) => exec({ method: "GET", path: "/api/v1/clipper/exports/{exportId}", params: { exportId }, query, options }),
			estimate: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/estimates", body, options }),
			getEstimate: (estimateId, options) => exec({ method: "GET", path: "/api/v1/clipper/estimates/{estimateId}", params: { estimateId }, options }),
			suggestCuts: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/suggestions", params: { projectId }, body, options }),
			reframeCut: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/reframes", params: { projectId }, body, options }),
			translateCaptions: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/translations", params: { projectId }, body, options }),
			searchVideo: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/visual-search", params: { projectId }, body, options }),
			retryJob: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/retry", params: { projectId }, body, options }),
			prepareVariants: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/variants", params: { projectId }, body, options }),
			applyVariants: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/variants/apply", params: { projectId }, body, options }),
			listDraftChannels: (projectId, query, options) => exec({ method: "GET", path: "/api/v1/clipper/projects/{projectId}/draft-channels", params: { projectId }, query, options }),
			prepareDrafts: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/drafts/preview", params: { projectId }, body, options }),
			createDrafts: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/drafts", params: { projectId }, body, options }),
			getPerformance: (projectId, query, options) => exec({ method: "GET", path: "/api/v1/clipper/projects/{projectId}/performance", params: { projectId }, query, options }),
			searchMoments: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/search", body, options }),
			getTranslation: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/translations/read", params: { projectId }, body, options }),
			updateTranslation: (projectId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/projects/{projectId}/translations/review", params: { projectId }, body, options }),
			getVisualMatches: (projectId, query, options) => exec({ method: "GET", path: "/api/v1/clipper/projects/{projectId}/visual-matches", params: { projectId }, query, options }),
			listEpisodes: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/podcasts", body, options }),
			resolvePost: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/sources/post", body, options }),
			importSource: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/imports", body, options }),
			cancelImport: (operationId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/imports/{operationId}/cancel", params: { operationId }, body, options }),
			prepareStory: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/stories/preview", body, options }),
			createStory: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/stories", body, options }),
			readSourceMap: (projectId, query, options) => exec({ method: "GET", path: "/api/v1/clipper/projects/{projectId}/source-map", params: { projectId }, query, options }),
			listRules: (query, options) => exec({ method: "GET", path: "/api/v1/clipper/rules", query, options }),
			saveRule: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/rules", body, options }),
			previewRule: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/rules/preview", body, options }),
			pauseRule: (ruleId, body, options) => exec({ method: "POST", path: "/api/v1/clipper/rules/{ruleId}/pause", params: { ruleId }, body, options }),
			listWebhooks: (options) => exec({ method: "GET", path: "/api/v1/clipper/webhooks", options }),
			subscribeWebhook: (body, options) => exec({ method: "POST", path: "/api/v1/clipper/webhooks", body, options }),
			deleteWebhook: (subscriptionId, body, options) => exec({ method: "DELETE", path: "/api/v1/clipper/webhooks/{subscriptionId}", params: { subscriptionId }, body, options }),
		},
		webhooks: {
			messages: (query, options) => exec({ method: "GET", path: "/api/v1/webhooks/messages", query, options }),
			events: (options) => exec({ method: "GET", path: "/api/v1/webhooks/events", options }),
			list: (query, options) => exec({ method: "GET", path: "/api/v1/webhooks", query, options }),
			create: (body, options) => exec({ method: "POST", path: "/api/v1/webhooks", body, options }),
			get: (id, options) => exec({ method: "GET", path: "/api/v1/webhooks/{id}", params: { id }, options }),
			update: (id, body, options) => exec({ method: "PATCH", path: "/api/v1/webhooks/{id}", params: { id }, body: body ?? {}, options }),
			delete: (id, options) => exec({ method: "DELETE", path: "/api/v1/webhooks/{id}", params: { id }, options }),
		},
		workflows: {
			listPieces: (query, options) => exec({ method: "GET", path: "/api/v1/workflow/pieces", query, options }),
			getPiece: (pieceName, options) => exec({ method: "GET", path: "/api/v1/workflow/pieces/{pieceName}", params: { pieceName }, options }),
			listConnections: (query, options) => exec({ method: "GET", path: "/api/v1/workflow/connections", query, options }),
			list: (query, options) => exec({ method: "GET", path: "/api/v1/workflow", query, options }),
			create: (body, options) => exec({ method: "POST", path: "/api/v1/workflow", body, options }),
			get: (id, options) => exec({ method: "GET", path: "/api/v1/workflow/{id}", params: { id }, options }),
			update: (id, body, options) => exec({ method: "PATCH", path: "/api/v1/workflow/{id}", params: { id }, body, options }),
			delete: (id, options) => exec({ method: "DELETE", path: "/api/v1/workflow/{id}", params: { id }, options }),
			publish: (id, body, options) => exec({ method: "POST", path: "/api/v1/workflow/{id}/publish", params: { id }, body: body ?? {}, options }),
			setActive: (id, body, options) => exec({ method: "POST", path: "/api/v1/workflow/{id}/active", params: { id }, body, options }),
			getWebhook: (id, options) => exec({ method: "GET", path: "/api/v1/workflow/{id}/webhook", params: { id }, options }),
			trigger: (id, body, options) => exec({ method: "POST", path: "/api/v1/workflow/{id}/trigger", params: { id }, body, options }),
			addStep: (id, body, options) => exec({ method: "POST", path: "/api/v1/workflow/{id}/step", params: { id }, body, options }),
			deleteStep: (id, stepId, options) => exec({ method: "DELETE", path: "/api/v1/workflow/{id}/step/{stepId}", params: { id, stepId }, options }),
			test: (id, body, options) => exec({ method: "POST", path: "/api/v1/workflow/{id}/test", params: { id }, body: body ?? {}, options }),
			listRuns: (id, query, options) => exec({ method: "GET", path: "/api/v1/workflow/{id}/runs", params: { id }, query, options }),
			getRun: (runId, options) => exec({ method: "GET", path: "/api/v1/workflow/runs/{runId}", params: { runId }, options }),
			cancelRun: (runId, options) => exec({ method: "POST", path: "/api/v1/workflow/runs/{runId}/cancel", params: { runId }, options }),
		},
		profile: {
			overview: (body, options) => exec({ method: "POST", path: "/api/v1/profile/overview", body, options }),
		},
		onlyfans: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/account/me", body, options }),
			subscribersCount: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/subscribers/count", query, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/posts/list", body, options }),
			postsScheduled: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/posts/scheduled", query, options }),
			postsScheduledList: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/posts/scheduled/list", body, options }),
			schedulesCalendarGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/schedules/calendar", query, options }),
			schedulesCalendar: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/schedules/calendar", body, options }),
			schedulesLaterPostGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/schedules/later/post", query, options }),
			schedulesLaterPost: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/schedules/later/post", body, options }),
			schedulesLaterChatGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/schedules/later/chat", query, options }),
			schedulesLaterChat: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/schedules/later/chat", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/posts/get", body, options }),
			postsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/posts/update", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/posts/delete", body, options }),
			mediaGet: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/media/get", body, options }),
			vault: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/vault", body, options }),
			vaultFoldersGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/vault/folders", query, options }),
			vaultFolders: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/vault/folders", body, options }),
			conversationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/conversations", query, options }),
			conversations: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/conversations", body, options }),
			conversationsInboxGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/conversations/inbox", query, options }),
			conversationsInbox: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/conversations/inbox", body, options }),
			conversationsMessagesGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/conversations/messages", query, options }),
			conversationsMessages: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/conversations/messages", body, options }),
			conversationsUsersGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/conversations/users", query, options }),
			conversationsUsers: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/conversations/users", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/conversations/message/send", body, options }),
			conversationsMessageStatsGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/conversations/message/stats", query, options }),
			conversationsMessageStats: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/conversations/message/stats", body, options }),
			listsGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/lists", query, options }),
			lists: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/lists", body, options }),
			listsMembers: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/lists/members", body, options }),
			listsMembersAdd: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/lists/members/add", body, options }),
			listsMembersRemove: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/lists/members/remove", body, options }),
			fansUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/fans/update", body, options }),
			fansBlockedGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/fans/blocked", query, options }),
			fansBlocked: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/fans/blocked", body, options }),
			fansRestrictedGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/fans/restricted", query, options }),
			fansRestricted: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/fans/restricted", body, options }),
			fansBlock: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/fans/block", body, options }),
			fansRestrict: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/fans/restrict", body, options }),
			subscriptionsGet: (query, options) => exec({ method: "GET", path: "/api/v1/onlyfans/subscriptions", query, options }),
			subscriptions: (body, options) => exec({ method: "POST", path: "/api/v1/onlyfans/subscriptions", body, options }),
		},
		fansly: {
			accountPermissions: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/account/permissions", body: body ?? {}, options }),
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/account/me", body, options }),
			tipGoalsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/tip-goals", query, options }),
			tipGoals: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/tip-goals", body, options }),
			tipGoalsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/tip-goals/create", body, options }),
			fansBlock: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/block", body, options }),
			fansUnblock: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/unblock", body, options }),
			fansMute: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/mute", body, options }),
			fansUnmute: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/unmute", body, options }),
			fansVip: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/vip", body, options }),
			fansUnvip: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/unvip", body, options }),
			fansReport: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/report", body, options }),
			followersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/followers", query, options }),
			followers: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/followers", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/delete", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/list", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/comments/delete", body, options }),
			postsEdit: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/edit", body, options }),
			postsReplyCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/reply/create", body, options }),
			postsSchedule: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/schedule", body, options }),
			postsScheduled: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/posts/scheduled", query, options }),
			postsScheduledList: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/scheduled/list", body, options }),
			postsScheduledCancel: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/scheduled/cancel", body, options }),
			postsTimelineHomeGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/posts/timeline/home", query, options }),
			postsTimelineHome: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/timeline/home", body, options }),
			postsTimelineListGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/posts/timeline/list", query, options }),
			postsTimelineList: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/timeline/list", body, options }),
			postsLike: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/like", body, options }),
			postsUnlike: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/posts/unlike", body, options }),
			vaultGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/vault", query, options }),
			vault: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/vault", body, options }),
			vaultFoldersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/vault/folders", query, options }),
			vaultFolders: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/vault/folders", body, options }),
			mediaGet: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/media/get", body, options }),
			mediaAccountGet: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/media/account/get", body, options }),
			mediaBundlesGet: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/media/bundles/get", body, options }),
			mediaPermissionsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/media/permissions/update", body, options }),
			mediaPurchaseHistory: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/media/purchase-history", body, options }),
			mediaOffersLocationGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/media/offers/location", query, options }),
			mediaOffersLocation: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/media/offers/location", body, options }),
			mediaDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/media/delete", body, options }),
			vaultFoldersCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/vault/folders/create", body, options }),
			wallsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/walls", query, options }),
			walls: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/walls", body, options }),
			wallsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/walls/create", body, options }),
			wallsOrder: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/walls/order", body, options }),
			wallsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/walls/delete", body, options }),
			wallsPostsAdd: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/walls/posts/add", body, options }),
			wallsPostsRemove: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/walls/posts/remove", body, options }),
			conversationsUnreadCountGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/conversations/unread-count", query, options }),
			conversationsUnreadCount: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/unread-count", body, options }),
			conversationsMessagesAck: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/messages/ack", body, options }),
			conversationsMessagesGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/conversations/messages", query, options }),
			conversationsMessages: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/messages", body, options }),
			conversationsMessageGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/conversations/message", query, options }),
			conversationsMessage: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/message", body, options }),
			conversationsTyping: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/typing", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/message/send", body, options }),
			conversationsMessageDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/message/delete", body, options }),
			conversationsMessagesBatch: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/messages/batch", body, options }),
			conversationsMessageLike: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/message/like", body, options }),
			conversationsMessageUnlike: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/message/unlike", body, options }),
			conversationsTypingAnnounce: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/conversations/typing/announce", body, options }),
			broadcasts: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/broadcasts", query, options }),
			broadcastsList: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/broadcasts/list", body, options }),
			broadcastsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/broadcasts/update", body, options }),
			broadcastsCancel: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/broadcasts/cancel", body, options }),
			subscribersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/subscribers", query, options }),
			subscribers: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscribers", body, options }),
			subscribersDetailsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/subscribers/details", query, options }),
			subscribersDetails: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscribers/details", body, options }),
			subscribersUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscribers/update", body, options }),
			fansNotesCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/notes/create", body, options }),
			fansNotesDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/notes/delete", body, options }),
			subscriptionsActiveGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/subscriptions/active", query, options }),
			subscriptionsActive: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscriptions/active", body, options }),
			subscriptionsTiersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/subscriptions/tiers", query, options }),
			subscriptionsTiers: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscriptions/tiers", body, options }),
			subscriptionsTiersCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscriptions/tiers/create", body, options }),
			subscriptionsTiersEdit: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscriptions/tiers/edit", body, options }),
			subscriptionsTiersDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/subscriptions/tiers/delete", body, options }),
			walletGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/wallet", query, options }),
			wallet: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/wallet", body, options }),
			walletListGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/wallet/list", query, options }),
			walletList: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/wallet/list", body, options }),
			walletTransactionsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/wallet/transactions", query, options }),
			walletTransactions: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/wallet/transactions", body, options }),
			earningsSummaryGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/earnings/summary", query, options }),
			earningsSummary: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/earnings/summary", body, options }),
			earningsTransactionsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/earnings/transactions", query, options }),
			earningsTransactions: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/earnings/transactions", body, options }),
			earningsStatsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/earnings/stats", query, options }),
			earningsStats: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/earnings/stats", body, options }),
			earningsStatsMonthlyGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/earnings/stats/monthly", query, options }),
			earningsStatsMonthly: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/earnings/stats/monthly", body, options }),
			analytics: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/analytics", body, options }),
			analyticsMediaOfferGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/analytics/media-offer", query, options }),
			analyticsMediaOffer: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/analytics/media-offer", body, options }),
			analyticsMediaOfferNewGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/analytics/media-offer/new", query, options }),
			analyticsMediaOfferNew: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/analytics/media-offer/new", body, options }),
			analyticsBroadcastGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/analytics/broadcast", query, options }),
			analyticsBroadcast: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/analytics/broadcast", body, options }),
			analyticsBroadcastDeletedGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/analytics/broadcast/deleted", query, options }),
			analyticsBroadcastDeleted: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/analytics/broadcast/deleted", body, options }),
			analyticsMediaDetailGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/analytics/media/detail", query, options }),
			analyticsMediaDetail: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/analytics/media/detail", body, options }),
			analyticsMediaTopGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/analytics/media/top", query, options }),
			analyticsMediaTop: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/analytics/media/top", body, options }),
			listsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fansly/lists", query, options }),
			lists: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/lists", body, options }),
			listsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/lists/create", body, options }),
			fansSearch: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/search", body, options }),
			fansSearchAccount: (body, options) => exec({ method: "POST", path: "/api/v1/fansly/fans/search/account", body, options }),
		},
		fanvue: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/account/me", body, options }),
			accountOverviewGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/account/overview", query, options }),
			accountOverview: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/account/overview", body, options }),
			accountGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/account", query, options }),
			account: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/account", body, options }),
			accountHealthGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/account/health", query, options }),
			accountHealth: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/account/health", body, options }),
			accountWarningsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/account/warnings", query, options }),
			accountWarnings: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/account/warnings", body, options }),
			accountMediaFlaggedGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/account/media/flagged", query, options }),
			accountMediaFlagged: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/account/media/flagged", body, options }),
			fansBlock: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/block", body, options }),
			fansUnblock: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/unblock", body, options }),
			fansMute: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/mute", body, options }),
			fansUnmute: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/unmute", body, options }),
			subscriptionsPrice: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/subscriptions/price", body, options }),
			conversationsUnreadCountGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/conversations/unread-count", query, options }),
			conversationsUnreadCount: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/unread-count", body, options }),
			accountNotificationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/account/notifications", query, options }),
			accountNotifications: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/account/notifications", body, options }),
			subscribersQuery: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/subscribers", query, options }),
			subscribers: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/subscribers", body, options }),
			subscribersItem: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/subscribers/item", query, options }),
			subscribersGet: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/subscribers/get", body, options }),
			followersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/followers", query, options }),
			followers: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/followers", body, options }),
			subscribersOnlineGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/subscribers/online", query, options }),
			subscribersOnline: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/subscribers/online", body, options }),
			fansBlockedGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/fans/blocked", query, options }),
			fansBlocked: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/blocked", body, options }),
			postsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/create", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/comments/delete", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/list", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/get", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/delete", body, options }),
			postsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/update", body, options }),
			postsPin: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/pin", body, options }),
			postsUnpin: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/unpin", body, options }),
			postsRepost: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/repost", body, options }),
			postsCommentsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/posts/comments", query, options }),
			postsComments: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/comments", body, options }),
			postsLikesGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/posts/likes", query, options }),
			postsLikes: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/likes", body, options }),
			postsTipsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/posts/tips", query, options }),
			postsTips: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/posts/tips", body, options }),
			conversations: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/conversations", query, options }),
			conversationsList: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/list", body, options }),
			conversationsMessagesGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/conversations/messages", query, options }),
			conversationsMessages: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/messages", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/message/send", body, options }),
			conversationsRead: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/read", body, options }),
			conversationsUnread: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/unread", body, options }),
			conversationsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/create", body, options }),
			conversationsItem: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/conversations/item", query, options }),
			conversationsGet: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/get", body, options }),
			conversationsMessageItem: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/conversations/message/item", query, options }),
			conversationsMessageGet: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/message/get", body, options }),
			conversationsMessageDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/message/delete", body, options }),
			conversationsMessagesBatch: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/messages/batch", body, options }),
			conversationsMessageMediaGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/conversations/message/media", query, options }),
			conversationsMessageMedia: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/message/media", body, options }),
			conversationsMediaGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/conversations/media", query, options }),
			conversationsMedia: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/media", body, options }),
			conversationsMessagesStatuses: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/messages/statuses", body, options }),
			conversationsTyping: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/conversations/typing", body, options }),
			broadcasts: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/broadcasts", query, options }),
			broadcastsList: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/broadcasts/list", body, options }),
			broadcastsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/broadcasts/update", body, options }),
			broadcastsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/broadcasts/delete", body, options }),
			earningsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/earnings", query, options }),
			earnings: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/earnings", body, options }),
			earningsPercentileGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/earnings/percentile", query, options }),
			earningsPercentile: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/earnings/percentile", body, options }),
			fansBulk: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/bulk", body, options }),
			fansBatch: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/batch", body, options }),
			fansProfilesBatch: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/profiles/batch", body, options }),
			fansRetentionGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/fans/retention", query, options }),
			fansRetention: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/retention", body, options }),
			earningsSpendingGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/earnings/spending", query, options }),
			earningsSpending: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/earnings/spending", body, options }),
			subscribersInsightsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/subscribers/insights", query, options }),
			subscribersInsights: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/subscribers/insights", body, options }),
			subscribersTopSpendersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/subscribers/top-spenders", query, options }),
			subscribersTopSpenders: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/subscribers/top-spenders", body, options }),
			subscribersUnsubscribeReasonsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/subscribers/unsubscribe-reasons", query, options }),
			subscribersUnsubscribeReasons: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/subscribers/unsubscribe-reasons", body, options }),
			earningsSummaryGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/earnings/summary", query, options }),
			earningsSummary: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/earnings/summary", body, options }),
			fansInsightsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/fans/insights", query, options }),
			fansInsights: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/fans/insights", body, options }),
			templatesCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/templates/create", body, options }),
			templatesItem: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/templates/item", query, options }),
			templatesGet: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/templates/get", body, options }),
			templates: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/templates", query, options }),
			templatesList: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/templates/list", body, options }),
			templatesDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/templates/delete", body, options }),
			templatesFoldersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/templates/folders", query, options }),
			templatesFolders: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/templates/folders", body, options }),
			automationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/automations", query, options }),
			automations: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/automations", body, options }),
			automationsUpsert: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/automations/upsert", body, options }),
			automationsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/automations/delete", body, options }),
			listsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/create", body, options }),
			listsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/lists", query, options }),
			lists: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists", body, options }),
			listsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/update", body, options }),
			listsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/delete", body, options }),
			listsMembersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/lists/members", query, options }),
			listsMembers: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/members", body, options }),
			listsMembersAdd: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/members/add", body, options }),
			listsMembersRemove: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/members/remove", body, options }),
			listsSmartGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/lists/smart", query, options }),
			listsSmart: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/smart", body, options }),
			listsSmartMembersGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/lists/smart/members", query, options }),
			listsSmartMembers: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/lists/smart/members", body, options }),
			mediaItem: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/media/item", query, options }),
			mediaGet: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/get", body, options }),
			mediaDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/delete", body, options }),
			mediaUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/update", body, options }),
			mediaEntitledGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/media/entitled", query, options }),
			mediaEntitled: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/entitled", body, options }),
			mediaGrant: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/grant", body, options }),
			mediaUploadSessionsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/upload-sessions/create", body, options }),
			mediaUploadSessionsComplete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/upload-sessions/complete", body, options }),
			mediaUploadSessionsPartUrl: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/upload-sessions/part-url", body, options }),
			mediaLinksCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/links/create", body, options }),
			mediaLinksGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/media/links", query, options }),
			mediaLinks: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/links", body, options }),
			mediaLinksDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/links/delete", body, options }),
			mediaLinksPurchaseStatusGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/media/links/purchase-status", query, options }),
			mediaLinksPurchaseStatus: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/media/links/purchase-status", body, options }),
			vaultGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/vault", query, options }),
			vault: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault", body, options }),
			vaultMedia: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/media", body, options }),
			vaultMediaBulk: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/media/bulk", body, options }),
			vaultFoldersCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/folders/create", body, options }),
			vaultFoldersGet: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/folders/get", body, options }),
			vaultFoldersRename: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/folders/rename", body, options }),
			vaultFoldersDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/folders/delete", body, options }),
			vaultFoldersMediaAttach: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/folders/media/attach", body, options }),
			vaultFoldersMediaDetach: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/folders/media/detach", body, options }),
			vaultFoldersMediaUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/vault/folders/media/update", body, options }),
			collectionsGet: (query, options) => exec({ method: "GET", path: "/api/v1/fanvue/collections", query, options }),
			collections: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/collections", body, options }),
			collectionsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/collections/create", body, options }),
			collectionsRename: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/collections/rename", body, options }),
			collectionsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/fanvue/collections/delete", body, options }),
		},
		twitter: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/twitter/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/account/me", body, options }),
			profileGet: (query, options) => exec({ method: "GET", path: "/api/v1/twitter/profile", query, options }),
			profile: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/profile", body, options }),
			conversationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/twitter/conversations", query, options }),
			conversations: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/conversations", body, options }),
			conversationsMessagesGet: (query, options) => exec({ method: "GET", path: "/api/v1/twitter/conversations/messages", query, options }),
			conversationsMessages: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/conversations/messages", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/conversations/message/send", body, options }),
			conversationsByUserGet: (query, options) => exec({ method: "GET", path: "/api/v1/twitter/conversations/by-user", query, options }),
			conversationsByUser: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/conversations/by-user", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/twitter/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/twitter/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/delete", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/comments/delete", body, options }),
			postsLike: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/like", body, options }),
			postsUnlike: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/unlike", body, options }),
			postsRepost: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/repost", body, options }),
			postsUnrepost: (body, options) => exec({ method: "POST", path: "/api/v1/twitter/posts/unrepost", body, options }),
		},
		instagram: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/account/me", body, options }),
			conversationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/conversations", query, options }),
			conversations: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/conversations", body, options }),
			conversationsMessagesGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/conversations/messages", query, options }),
			conversationsMessages: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/conversations/messages", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/conversations/message/send", body, options }),
			analytics: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/analytics", body, options }),
			analyticsContentGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/analytics/content", query, options }),
			analyticsContent: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/analytics/content", body, options }),
			analyticsFollowerGrowthGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/analytics/follower-growth", query, options }),
			analyticsFollowerGrowth: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/analytics/follower-growth", body, options }),
			analyticsProfileActivityGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/analytics/profile-activity", query, options }),
			analyticsProfileActivity: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/analytics/profile-activity", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/list", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/comments/delete", body, options }),
			postsCommentsHide: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/comments/hide", body, options }),
			postsCommentsItem: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/posts/comments/item", query, options }),
			postsCommentsGet: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/comments/get", body, options }),
			postsCommentsRepliesGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/posts/comments/replies", query, options }),
			postsCommentsReplies: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/comments/replies", body, options }),
			postsPublishingLimitGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/posts/publishing-limit", query, options }),
			postsPublishingLimit: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/publishing-limit", body, options }),
			postsAnalyticsGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/posts/analytics", query, options }),
			postsAnalytics: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/analytics", body, options }),
			postsMediaGet: (query, options) => exec({ method: "GET", path: "/api/v1/instagram/posts/media", query, options }),
			postsMedia: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/media", body, options }),
			postsMetrics: (body, options) => exec({ method: "POST", path: "/api/v1/instagram/posts/metrics", body, options }),
		},
		linkedin: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/account/me", body, options }),
			accountOverviewGet: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/account/overview", query, options }),
			accountOverview: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/account/overview", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/delete", body, options }),
			postsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/update", body, options }),
			postsReshare: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/reshare", body, options }),
			postsOverviewGet: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/posts/overview", query, options }),
			postsOverview: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/overview", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/comments/delete", body, options }),
			postsCommentsItem: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/posts/comments/item", query, options }),
			postsCommentsGet: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/comments/get", body, options }),
			postsCommentsRepliesGet: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/posts/comments/replies", query, options }),
			postsCommentsReplies: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/comments/replies", body, options }),
			postsCommentsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/posts/comments/update", body, options }),
			mediaGet: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/media/get", body, options }),
			organizationsGet: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/organizations/get", body, options }),
			organizationsFindGet: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/organizations/find", query, options }),
			organizationsFind: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/organizations/find", body, options }),
			organizationsFindParentGet: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/organizations/find/parent", query, options }),
			organizationsFindParent: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/organizations/find/parent", body, options }),
			organizationsFollowersCountGet: (query, options) => exec({ method: "GET", path: "/api/v1/linkedin/organizations/followers/count", query, options }),
			organizationsFollowersCount: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/organizations/followers/count", body, options }),
			organizationsRoleRequest: (body, options) => exec({ method: "POST", path: "/api/v1/linkedin/organizations/role/request", body, options }),
		},
		tiktok: {
			musicVideos: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/music/videos", body, options }),
			musicResolveUrl: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/music/resolve-url", body, options }),
			musicDetails: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/music/details", body, options }),
			musicSearch: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/music/search", body, options }),
			musicTrending: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/music/trending", body, options }),
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/account/me", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/posts/list", body, options }),
			postsListAll: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/posts/list/all", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/posts/delete", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/posts/comments/delete", body, options }),
			postsComments: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/posts/comments", query, options }),
			postsCommentsList: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/posts/comments/list", body, options }),
			hashtagsSuggestions: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/hashtags/suggestions", body, options }),
			mentionsPostsGet: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/mentions/posts", query, options }),
			mentionsPosts: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/mentions/posts", body, options }),
			mentionsPostGet: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/mentions/post", query, options }),
			mentionsPost: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/mentions/post", body, options }),
			mentionsKeywordsGet: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/mentions/keywords", query, options }),
			mentionsKeywords: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/mentions/keywords", body, options }),
			mentionsHashtagsPostsGet: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/mentions/hashtags/posts", query, options }),
			mentionsHashtagsPosts: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/mentions/hashtags/posts", body, options }),
			mentionsHashtagsValidGet: (query, options) => exec({ method: "GET", path: "/api/v1/tiktok/mentions/hashtags/valid", query, options }),
			mentionsHashtagsValid: (body, options) => exec({ method: "POST", path: "/api/v1/tiktok/mentions/hashtags/valid", body, options }),
		},
		youtube: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/youtube/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/account/me", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/youtube/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/youtube/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/posts/delete", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/posts/comments/delete", body, options }),
			postsComments: (query, options) => exec({ method: "GET", path: "/api/v1/youtube/posts/comments", query, options }),
			postsCommentsGet: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/posts/comments/get", body, options }),
			mediaUpload: (body, options) => exec({ method: "POST", path: "/api/v1/youtube/media/upload", body, options }),
		},
		threads: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/threads/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/threads/account/me", body, options }),
			usersItem: (query, options) => exec({ method: "GET", path: "/api/v1/threads/users/item", query, options }),
			usersGet: (body, options) => exec({ method: "POST", path: "/api/v1/threads/users/get", body, options }),
			locationsSearch: (body, options) => exec({ method: "POST", path: "/api/v1/threads/locations/search", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/threads/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/threads/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/delete", body, options }),
			postsCreatePoll: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/create/poll", body, options }),
			postsPollItem: (query, options) => exec({ method: "GET", path: "/api/v1/threads/posts/poll/item", query, options }),
			postsPollGet: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/poll/get", body, options }),
			postsRepost: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/repost", body, options }),
			postsUnrepost: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/unrepost", body, options }),
			postsReposts: (query, options) => exec({ method: "GET", path: "/api/v1/threads/posts/reposts", query, options }),
			postsRepostsList: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/reposts/list", body, options }),
			postsQuote: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/quote", body, options }),
			postsQuotes: (query, options) => exec({ method: "GET", path: "/api/v1/threads/posts/quotes", query, options }),
			postsQuotesList: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/quotes/list", body, options }),
			postsCreateQuote: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/create/quote", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/comments/create", body, options }),
			postsCommentsHide: (body, options) => exec({ method: "POST", path: "/api/v1/threads/posts/comments/hide", body, options }),
			search: (body, options) => exec({ method: "POST", path: "/api/v1/threads/search", body, options }),
		},
		bluesky: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/account/me", body, options }),
			listsGet: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/lists", query, options }),
			lists: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/lists", body, options }),
			usersBlock: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/users/block", body, options }),
			usersUnblock: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/users/unblock", body, options }),
			usersMute: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/users/mute", body, options }),
			usersUnmute: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/users/unmute", body, options }),
			mentions: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/mentions", body, options }),
			feedsGet: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/feeds", query, options }),
			feeds: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/feeds", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/conversations/message/send", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/delete", body, options }),
			postsLike: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/like", body, options }),
			postsRepost: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/repost", body, options }),
			postsGlobalFind: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/global/find", body, options }),
			postsGlobalLike: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/global/like", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/comments/delete", body, options }),
			postsCommentsHide: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/comments/hide", body, options }),
			postsCommentsReport: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/comments/report", body, options }),
			postsCommentsItem: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/posts/comments/item", query, options }),
			postsCommentsGet: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/posts/comments/get", body, options }),
			conversationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/conversations", query, options }),
			conversations: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/conversations", body, options }),
			conversationsMessagesGet: (query, options) => exec({ method: "GET", path: "/api/v1/bluesky/conversations/messages", query, options }),
			conversationsMessages: (body, options) => exec({ method: "POST", path: "/api/v1/bluesky/conversations/messages", body, options }),
		},
		facebook: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/account/me", body, options }),
			accountPictureGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/account/picture", query, options }),
			accountPicture: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/account/picture", body, options }),
			accountOverviewGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/account/overview", query, options }),
			accountOverview: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/account/overview", body, options }),
			analyticsGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/analytics", query, options }),
			analytics: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/analytics", body, options }),
			conversationsQuery: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/conversations", query, options }),
			conversations: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations", body, options }),
			conversationsMessagesGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/conversations/messages", query, options }),
			conversationsMessages: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/messages", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/message/send", body, options }),
			conversationsItem: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/conversations/item", query, options }),
			conversationsGet: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/get", body, options }),
			conversationsListGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/conversations/list", query, options }),
			conversationsList: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/list", body, options }),
			conversationsFindGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/conversations/find", query, options }),
			conversationsFind: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/find", body, options }),
			conversationsOwnedGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/conversations/owned", query, options }),
			conversationsOwned: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/owned", body, options }),
			conversationsMessageItem: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/conversations/message/item", query, options }),
			conversationsMessageGet: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/message/get", body, options }),
			conversationsMessageSendMedia: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/message/send/media", body, options }),
			conversationsMessageSendImages: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/conversations/message/send/images", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/delete", body, options }),
			postsOverviewGet: (query, options) => exec({ method: "GET", path: "/api/v1/facebook/posts/overview", query, options }),
			postsOverview: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/overview", body, options }),
			postsAnalyticsVideo: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/analytics/video", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/comments/delete", body, options }),
			postsCommentsHide: (body, options) => exec({ method: "POST", path: "/api/v1/facebook/posts/comments/hide", body, options }),
		},
		pinterest: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/account/me", body, options }),
			boards: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/boards", query, options }),
			boardsList: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/list", body, options }),
			boardsItem: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/boards/item", query, options }),
			boardsGet: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/get", body, options }),
			boardsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/create", body, options }),
			boardsSectionsGet: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/boards/sections", query, options }),
			boardsSections: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/sections", body, options }),
			boardsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/update", body, options }),
			boardsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/delete", body, options }),
			boardsPinsGet: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/boards/pins", query, options }),
			boardsPins: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/pins", body, options }),
			boardsSectionsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/sections/create", body, options }),
			boardsSectionsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/sections/update", body, options }),
			boardsSectionsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/sections/delete", body, options }),
			boardsSectionsPinsGet: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/boards/sections/pins", query, options }),
			boardsSectionsPins: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/boards/sections/pins", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/posts/list", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/posts/get", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/posts/delete", body, options }),
			postsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/posts/update", body, options }),
			postsSave: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/posts/save", body, options }),
			analyticsPins: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/analytics/pins", body, options }),
			media: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/media", query, options }),
			mediaList: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/media/list", body, options }),
			mediaRegister: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/media/register", body, options }),
			mediaGet: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/media/get", body, options }),
			postsPinsGet: (query, options) => exec({ method: "GET", path: "/api/v1/pinterest/posts/pins", query, options }),
			postsPins: (body, options) => exec({ method: "POST", path: "/api/v1/pinterest/posts/pins", body, options }),
		},
		reddit: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/reddit/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/account/me", body, options }),
			usersProfileGet: (query, options) => exec({ method: "GET", path: "/api/v1/reddit/users/profile", query, options }),
			usersProfile: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/users/profile", body, options }),
			subredditsSearchByName: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/subreddits/search-by-name", body, options }),
			subredditsSearch: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/subreddits/search", body, options }),
			subredditsFlairsGet: (query, options) => exec({ method: "GET", path: "/api/v1/reddit/subreddits/flairs", query, options }),
			subredditsFlairs: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/subreddits/flairs", body, options }),
			subredditsWikiGet: (query, options) => exec({ method: "GET", path: "/api/v1/reddit/subreddits/wiki", query, options }),
			subredditsWiki: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/subreddits/wiki", body, options }),
			subredditsWikiPageGet: (query, options) => exec({ method: "GET", path: "/api/v1/reddit/subreddits/wiki/page", query, options }),
			subredditsWikiPage: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/subreddits/wiki/page", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/reddit/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/reddit/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/delete", body, options }),
			postsSticky: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/sticky", body, options }),
			postsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/update", body, options }),
			postsVote: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/vote", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/comments/delete", body, options }),
			postsCommentsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/comments/update", body, options }),
			postsCommentsVote: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/comments/vote", body, options }),
			postsCommentsReply: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/posts/comments/reply", body, options }),
			info: (body, options) => exec({ method: "POST", path: "/api/v1/reddit/info", body: body ?? {}, options }),
		},
		snapchat: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/account/me", body, options }),
			usersItem: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/users/item", query, options }),
			usersGet: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/users/get", body, options }),
			organizationsProfilesGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/organizations/profiles", query, options }),
			organizationsProfiles: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/organizations/profiles", body, options }),
			usersDiscoverGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/users/discover", query, options }),
			usersDiscover: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/users/discover", body, options }),
			search: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/search", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/get", body, options }),
			postsOverviewGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/overview", query, options }),
			postsOverview: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/overview", body, options }),
			postsStoriesGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/stories", query, options }),
			postsStories: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/stories", body, options }),
			postsStoriesSnapsGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/stories/snaps", query, options }),
			postsStoriesSnaps: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/stories/snaps", body, options }),
			postsStoriesSavedGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/stories/saved", query, options }),
			postsStoriesSaved: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/stories/saved", body, options }),
			postsStoriesSavedSnapsGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/stories/saved/snaps", query, options }),
			postsStoriesSavedSnaps: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/stories/saved/snaps", body, options }),
			postsSpotlight: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/spotlight", query, options }),
			postsSpotlightList: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/spotlight/list", body, options }),
			postsSpotlightItem: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/posts/spotlight/item", query, options }),
			postsSpotlightGet: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/posts/spotlight/get", body, options }),
			analyticsStatsGet: (query, options) => exec({ method: "GET", path: "/api/v1/snapchat/analytics/stats", query, options }),
			analyticsStats: (body, options) => exec({ method: "POST", path: "/api/v1/snapchat/analytics/stats", body, options }),
		},
		mastodon: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/account/me", body, options }),
			usersItem: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/users/item", query, options }),
			usersGet: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/get", body, options }),
			usersStatusesGet: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/users/statuses", query, options }),
			usersStatuses: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/statuses", body, options }),
			accountUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/account/update", body, options }),
			usersRelationships: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/relationships", body, options }),
			usersFollow: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/follow", body, options }),
			usersUnfollow: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/unfollow", body, options }),
			usersBlock: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/block", body, options }),
			usersUnblock: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/unblock", body, options }),
			usersMute: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/mute", body, options }),
			usersUnmute: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/users/unmute", body, options }),
			search: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/search", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/list", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/delete", body, options }),
			postsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/update", body, options }),
			postsLike: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/like", body, options }),
			postsUnlike: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/unlike", body, options }),
			postsReblog: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/reblog", body, options }),
			postsUnreblog: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/unreblog", body, options }),
			postsPin: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/pin", body, options }),
			postsUnpin: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/unpin", body, options }),
			postsBookmark: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/bookmark", body, options }),
			postsUnbookmark: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/unbookmark", body, options }),
			postsMute: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/mute", body, options }),
			postsUnmute: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/unmute", body, options }),
			pollsItem: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/polls/item", query, options }),
			pollsGet: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/polls/get", body, options }),
			pollsVote: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/polls/vote", body, options }),
			postsCommentsItem: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/posts/comments/item", query, options }),
			postsCommentsGet: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/comments/get", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/posts/comments/delete", body, options }),
			conversationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/conversations", query, options }),
			conversations: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/conversations", body, options }),
			conversationsRead: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/conversations/read", body, options }),
			conversationsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/conversations/delete", body, options }),
			conversationsFindByStatusGet: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/conversations/find-by-status", query, options }),
			conversationsFindByStatus: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/conversations/find-by-status", body, options }),
			conversationsMessageSend: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/conversations/message/send", body, options }),
			mediaItem: (query, options) => exec({ method: "GET", path: "/api/v1/mastodon/media/item", query, options }),
			mediaGet: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/media/get", body, options }),
			mediaUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/mastodon/media/update", body, options }),
		},
		googleBusiness: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/google-business/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/account/me", body, options }),
			locationsGet: (query, options) => exec({ method: "GET", path: "/api/v1/google-business/locations", query, options }),
			locations: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/locations", body, options }),
			notificationsSubscribe: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/notifications/subscribe", body, options }),
			analyticsLocationGet: (query, options) => exec({ method: "GET", path: "/api/v1/google-business/analytics/location", query, options }),
			analyticsLocation: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/analytics/location", body, options }),
			analyticsMulti: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/analytics/multi", body, options }),
			media: (query, options) => exec({ method: "GET", path: "/api/v1/google-business/media", query, options }),
			mediaList: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/media/list", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/google-business/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/posts/get", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/posts/delete", body, options }),
			postsCommentsCreate: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/posts/comments/create", body, options }),
			postsCommentsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/posts/comments/delete", body, options }),
			postsComments: (query, options) => exec({ method: "GET", path: "/api/v1/google-business/posts/comments", query, options }),
			postsCommentsList: (body, options) => exec({ method: "POST", path: "/api/v1/google-business/posts/comments/list", body, options }),
		},
		redgifs: {
			accountMeGet: (query, options) => exec({ method: "GET", path: "/api/v1/redgifs/account/me", query, options }),
			accountMe: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/account/me", body, options }),
			tagsGet: (query, options) => exec({ method: "GET", path: "/api/v1/redgifs/tags", query, options }),
			tags: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/tags", body, options }),
			postsItem: (query, options) => exec({ method: "GET", path: "/api/v1/redgifs/posts/item", query, options }),
			postsGet: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/get", body, options }),
			posts: (query, options) => exec({ method: "GET", path: "/api/v1/redgifs/posts", query, options }),
			postsList: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/list", body, options }),
			postsAliasesCreate: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/aliases/create", body, options }),
			postsAliases: (query, options) => exec({ method: "GET", path: "/api/v1/redgifs/posts/aliases", query, options }),
			postsAliasesList: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/aliases/list", body, options }),
			postsAliasesItem: (query, options) => exec({ method: "GET", path: "/api/v1/redgifs/posts/aliases/item", query, options }),
			postsAliasesGet: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/aliases/get", body, options }),
			postsAliasesDelete: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/aliases/delete", body, options }),
			postsHide: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/hide", body, options }),
			postsUpdate: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/update", body, options }),
			postsDelete: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/posts/delete", body, options }),
			analyticsGet: (query, options) => exec({ method: "GET", path: "/api/v1/redgifs/analytics", query, options }),
			analytics: (body, options) => exec({ method: "POST", path: "/api/v1/redgifs/analytics", body, options }),
		},
		scrape: {
			amazon: {
				shop: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/amazon/shop", query, options }),
			},
			appleMusic: {
				artist: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/apple-music/artist", query, options }),
				album: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/apple-music/album", query, options }),
				track: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/apple-music/track", query, options }),
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/apple-music/search", query, options }),
			},
			bluesky: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/bluesky/profile", query, options }),
				userPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/bluesky/user/posts", query, options }),
				post: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/bluesky/post", query, options }),
			},
			facebook: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/profile", query, options }),
				profileReels: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/profile/reels", query, options }),
				profilePhotos: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/profile/photos", query, options }),
				profilePosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/profile/posts", query, options }),
				profileEvents: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/profile/events", query, options }),
				post: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/post", query, options }),
				postTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/post/transcript", query, options }),
				postComments: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/post/comments", query, options }),
				postCommentReplies: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/post/comment/replies", query, options }),
				groupPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/group/posts", query, options }),
				marketplaceLocationSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/marketplace/location/search", query, options }),
				marketplaceSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/marketplace/search", query, options }),
				marketplaceItem: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/marketplace/item", query, options }),
				eventsSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/events/search", query, options }),
				events: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/events", query, options }),
				eventDetails: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/event/details", query, options }),
				adLibraryAd: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/adLibrary/ad", query, options }),
				adLibraryAdTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/adLibrary/ad/transcript", query, options }),
				adLibrarySearchAds: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/adLibrary/search/ads", query, options }),
				adLibraryCompanyAds: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/adLibrary/company/ads", query, options }),
				adLibrarySearchCompanies: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/facebook/adLibrary/search/companies", query, options }),
			},
			github: {
				user: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/user", query, options }),
				userRepositories: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/user/repositories", query, options }),
				userPullRequests: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/user/pull-requests", query, options }),
				userActivity: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/user/activity", query, options }),
				userFollowers: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/user/followers", query, options }),
				userFollowing: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/user/following", query, options }),
				userContributions: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/user/contributions", query, options }),
				repository: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/repository", query, options }),
				trendingRepositories: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/trending/repositories", query, options }),
				trendingDevelopers: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/github/trending/developers", query, options }),
			},
			google: {
				companyAds: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/google/company/ads", query, options }),
				ad: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/google/ad", query, options }),
				adLibraryAdvertisersSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/google/adLibrary/advertisers/search", query, options }),
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/google/search", query, options }),
			},
			instagram: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/profile", query, options }),
				basicProfile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/basic-profile", query, options }),
				userPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/user/posts", query, options }),
				userReels: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/user/reels", query, options }),
				post: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/post", query, options }),
				mediaTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/media/transcript", query, options }),
				searchHashtag: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/search/hashtag", query, options }),
				searchProfiles: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/search/profiles", query, options }),
				reelsSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/reels/search", query, options }),
				audioReels: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/audio/reels", query, options }),
				reelsTrending: (options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/reels/trending", options }),
				postComments: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/post/comments", query, options }),
				userHighlights: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/user/highlights", query, options }),
				userHighlightDetail: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/user/highlight/detail", query, options }),
				userEmbed: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/instagram/user/embed", query, options }),
			},
			kick: {
				clip: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/kick/clip", query, options }),
			},
			kwai: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/kwai/profile", query, options }),
				userPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/kwai/user/posts", query, options }),
				post: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/kwai/post", query, options }),
			},
			linkedin: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/profile", query, options }),
				company: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/company", query, options }),
				companyPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/company/posts", query, options }),
				searchPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/search/posts", query, options }),
				post: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/post", query, options }),
				postTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/post/transcript", query, options }),
				adsSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/ads/search", query, options }),
				ad: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkedin/ad", query, options }),
			},
			pinterest: {
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/pinterest/search", query, options }),
				pin: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/pinterest/pin", query, options }),
				userBoards: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/pinterest/user/boards", query, options }),
				board: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/pinterest/board", query, options }),
			},
			reddit: {
				subredditDetails: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/reddit/subreddit/details", query, options }),
				subreddit: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/reddit/subreddit", query, options }),
				subredditSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/reddit/subreddit/search", query, options }),
				postComments: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/reddit/post/comments", query, options }),
				postTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/reddit/post/transcript", query, options }),
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/reddit/search", query, options }),
			},
			rumble: {
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/rumble/search", query, options }),
				channelVideos: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/rumble/channel/videos", query, options }),
				video: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/rumble/video", query, options }),
				videoTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/rumble/video/transcript", query, options }),
				videoComments: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/rumble/video/comments", query, options }),
			},
			snapchat: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/snapchat/profile", query, options }),
				spotlight: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/snapchat/spotlight", query, options }),
				spotlightComments: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/snapchat/spotlight/comments", query, options }),
			},
			soundcloud: {
				artist: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/soundcloud/artist", query, options }),
				artistTracks: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/soundcloud/artist/tracks", query, options }),
				track: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/soundcloud/track", query, options }),
			},
			spotify: {
				artist: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/spotify/artist", query, options }),
				track: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/spotify/track", query, options }),
				album: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/spotify/album", query, options }),
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/spotify/search", query, options }),
				podcast: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/spotify/podcast", query, options }),
				podcastEpisodes: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/spotify/podcast/episodes", query, options }),
			},
			threads: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/threads/profile", query, options }),
				userPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/threads/user/posts", query, options }),
				post: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/threads/post", query, options }),
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/threads/search", query, options }),
				searchUsers: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/threads/search/users", query, options }),
			},
			tiktok: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/profile", query, options }),
				profileRegion: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/profile/region", query, options }),
				userAudience: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/user/audience", query, options }),
				profileVideos: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/profile/videos", query, options }),
				video: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/video", query, options }),
				videoTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/video/transcript", query, options }),
				userLive: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/user/live", query, options }),
				live: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/live", query, options }),
				videoComments: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/video/comments", query, options }),
				videoCommentReplies: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/video/comment/replies", query, options }),
				userFollowing: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/user/following", query, options }),
				userFollowers: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/user/followers", query, options }),
				searchUsers: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/search/users", query, options }),
				searchSuggestions: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/search/suggestions", query, options }),
				searchHashtag: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/search/hashtag", query, options }),
				searchKeyword: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/search/keyword", query, options }),
				searchTop: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/search/top", query, options }),
				creatorsPopular: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/creators/popular", query, options }),
				song: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/song", query, options }),
				songVideos: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/song/videos", query, options }),
				getTrendingFeed: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/get-trending-feed", query, options }),
				shopSearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/shop/search", query, options }),
				shopProducts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/shop/products", query, options }),
				product: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/product", query, options }),
				shopProductReviews: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/shop/product/reviews", query, options }),
				userShowcase: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/user/showcase", query, options }),
				adLibrarySearch: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/ad-library/search", query, options }),
				adLibraryAd: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/tiktok/ad-library/ad", query, options }),
			},
			truthsocial: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/truthsocial/profile", query, options }),
				userPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/truthsocial/user/posts", query, options }),
				post: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/truthsocial/post", query, options }),
			},
			twitch: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitch/profile", query, options }),
				userVideos: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitch/user/videos", query, options }),
				userSchedule: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitch/user/schedule", query, options }),
				clip: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitch/clip", query, options }),
			},
			twitter: {
				profile: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitter/profile", query, options }),
				userTweets: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitter/user-tweets", query, options }),
				tweet: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitter/tweet", query, options }),
				tweetTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitter/tweet/transcript", query, options }),
				community: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitter/community", query, options }),
				communityTweets: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/twitter/community/tweets", query, options }),
			},
			youtube: {
				channel: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/channel", query, options }),
				channelVideos: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/channel-videos", query, options }),
				channelPlaylists: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/channel/playlists", query, options }),
				channelLives: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/channel/lives", query, options }),
				channelCommunityPosts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/channel/community-posts", query, options }),
				channelShorts: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/channel/shorts", query, options }),
				video: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/video", query, options }),
				videoTranscript: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/video/transcript", query, options }),
				videoSponsors: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/video/sponsors", query, options }),
				search: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/search", query, options }),
				searchHashtag: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/search/hashtag", query, options }),
				videoComments: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/video/comments", query, options }),
				videoCommentReplies: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/video/comment/replies", query, options }),
				shortsTrending: (options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/shorts/trending", options }),
				playlist: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/playlist", query, options }),
				communityPost: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/youtube/community-post", query, options }),
			},
			linktree: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linktree", query, options }),
			komi: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/komi", query, options }),
			pillar: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/pillar", query, options }),
			linkbio: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkbio", query, options }),
			linkme: (query, options) => exec({ method: "GET", path: "/api/v1/scrape/linkme", query, options }),
		},
	};
}
