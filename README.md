# @posttu/sdk

[![npm version](https://img.shields.io/npm/v/@posttu/sdk.svg)](https://www.npmjs.com/package/@posttu/sdk)
[![license](https://img.shields.io/npm/l/@posttu/sdk.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6.svg)](https://www.typescriptlang.org/)
[![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](./package.json)

Zero-dependency TypeScript SDK for the **[Posttu API](https://posttu.com)** — automate **OnlyFans**, **Fansly**, **Fanvue**, and **18+ social platforms** (X/Twitter, Instagram, LinkedIn, TikTok, YouTube, Threads, Bluesky, Facebook, Pinterest, Reddit, Snapchat, Mastodon, Google Business, RedGifs) plus **Clipper** for video and podcasts, unified inbox, social listening, workflow automation, **164 public scrapers**, and Svix webhook signature verification.

- **Strongly typed operations** generated directly from the OpenAPI 3.1 specification (zero `any`)
- **Zero runtime dependencies** — powered by native `fetch` and Web Crypto (`crypto.subtle`)
- **Universal runtime support** — Node.js 18+, Bun, Deno, Cloudflare Workers, Vercel Edge, and Next.js
- **Read retries** with exponential backoff, jitter and support for `Retry-After`
- **Built-in Svix webhook verification** — constant-time HMAC-SHA256 verification with zero Node-only dependencies

---

## Upgrading to SDK 5

Existing methods still use their original HTTP verbs. SDK 5 adds typed GET alternatives and corrects response types, required selectors and optional profile fields. Run TypeScript checks before upgrading. Legacy type exports remain available for existing integrations. Treat authorized OnlyFans, Fansly and RedGIFs data as provider-owned, and check the Posttu success flag before inspecting that data.

On keyed platform writes, pass `{ headers: { "Idempotency-Key": intentId } }` as the request options. Save the key with the intent and use the same credential, operation and payload for recovery. A replay can return the original error. Check `PosttuApiError.code`, `requestId`, `details` and any confirmed IDs before deciding what remains to do. Never issue a new key just to bypass a conflict.

### Acknowledgements and replay metadata

A successful HTTP status alone cannot confirm a platform write. If required acknowledgement fields are missing, the SDK throws a non-retryable `PosttuApiError` with `outcome: "unconfirmed"`. Check the destination before considering another action. Explicitly bodyless endpoints and confirmed OnlyFans posts retain their existing response shapes.

Set `onReceipt` on the client or on one request to observe replay and storage headers separately from the returned payload. The per-request observer takes precedence. The observer runs only when the server supplies receipt metadata on a successful response. Observer failures do not change the result or trigger a retry. On a failed response, inspect `PosttuApiError.receipt`.

```ts
const result = await posttu.twitter.postsDelete(
  { channelId, tweetIds: ["101"] },
  {
    headers: { "Idempotency-Key": intentId },
    onReceipt(receipt) {
      if (receipt.status === "unconfirmed") {
        console.warn("Receipt storage failed. Verify the returned IDs manually. Do not resubmit.", receipt.requestId);
      }
      if (receipt.replayed) console.info("Saved receipt", receipt.originalRequestId);
    },
  },
);
```

A storage warning can accompany a confirmed provider action. Keep the returned IDs. A replay can include both the current `requestId` and `originalRequestId`. The SDK exposes neither credentials nor the submitted key in receipt metadata.

## Installation

```bash
npm install @posttu/sdk
# or
pnpm add @posttu/sdk
# or
bun add @posttu/sdk
# or
yarn add @posttu/sdk
```

---

## Quickstart

Generate an API key from **Settings → API Keys** in your [Posttu Dashboard](https://posttu.com).

```ts
import { Posttu } from "@posttu/sdk";

// Reads POSTTU_API_KEY automatically in Node/Bun if `apiKey` is omitted
const posttu = new Posttu({
  apiKey: process.env.POSTTU_API_KEY,
});

const posts = await posttu.posts.list({ limit: 20 });
console.log(posts);
```

### Configuration Options

```ts
const posttu = new Posttu({
  apiKey: process.env.POSTTU_API_KEY, // Required (or set POSTTU_API_KEY env var)
  baseUrl: "https://posttu.com",      // Default: "https://posttu.com"
  timeoutMs: 30_000,                  // Default: 30000ms
  maxRetries: 2,                      // Up to 2 retries for eligible reads
  defaultHeaders: {
    "X-Client-App": "my-integration",
  },
});
```

---

## Clip a video or podcast

Version 5.3 adds `posttu.clipper`. Use an explicit `clipper:read` grant and Media access to list recordings and get an estimate. Add `clipper:generate` to request approval and start work. Use `clipper:transcript` only when the agent needs speech. [Check the action scopes](https://docs.posttu.com/api-reference/clipper/overview) before connecting a client.

```ts
import { Posttu, type ClipperEstimateResult, type ClipperGetOperationResult } from "@posttu/sdk";

const posttu = new Posttu(); // Reads POSTTU_API_KEY

async function quoteInterview(mediaId: string, intentId: string): Promise<ClipperEstimateResult> {
  const { data } = await posttu.clipper.estimate(
    {
      action: "start",
      mediaId,
      options: { mode: "both", count: 3, aspect: "9:16" },
      requestApproval: true,
    },
    { idempotencyKey: `${intentId}-estimate` },
  );
  return data;
}

async function startInterview(estimateId: string, intentId: string, budget: number): Promise<ClipperEstimateResult | ClipperGetOperationResult> {
  const { data } = await posttu.clipper.getEstimate(estimateId);
  if (data.action !== "start" || data.status !== "approved" || !data.approvalId) {
    return data;
  }
  if (!Number.isFinite(budget) || data.maxCredits > budget) throw new Error("Estimate exceeds budget");
  const { data: job } = await posttu.clipper.start(
    { estimateId, approvalId: data.approvalId, maxCredits: data.maxCredits },
    { idempotencyKey: `${intentId}-start` },
  );
  return (await posttu.clipper.getOperation(job.operationId)).data;
}
```

Get `mediaId` from `posttu.clipper.listSources({ limit: 5 })`. Save a unique `intentId` with the job before calling `quoteInterview`. The estimate itself spends no credits. Pending approvals have a `reviewPath`. A consumed estimate points to its operation. Use `getProject(projectId)` for the latest revision and job version before an edit.

Every write requires `idempotencyKey`, including estimates and DELETE requests. A lost reply can hide an accepted operation. Reuse the original key and unchanged inputs, or call `posttu.clipper.findOperation({ action: "start_clipper", requestKey })` with the original start key. `onReceipt` reports replays. The low-level `posttu.request` accepts `idempotencyKey` alongside `body` and `params`.

The `ClipperEvent` type covers the five opt-in [job events](https://docs.posttu.com/webhooks/core-events#clipper-job-events). Verify the raw body with `verifyWebhookSignature` before parsing. Use `eventId` to deduplicate repeated deliveries.

[Follow the complete workflow](https://docs.posttu.com/guides/clipper) to prepare private drafts, check performance and set recurring limits.

## Examples

### Find automation templates

Use `workflows:read` to [browse the catalog](https://docs.posttu.com/api-reference/automations/list-templates). Call `listTemplates()` without arguments to discover valid filters. Pass arrays or comma-separated strings for platforms and triggers. A template can match any value in each list and must match every supplied filter.

```ts
const { data } = await posttu.automations.listTemplates({
  platforms: ["BLUESKY", "MASTODON"],
  category: "comment_to_dm",
  triggers: ["new_dm"],
});
console.log(data.platforms, data.categories, data.triggers);
console.table(data.templates.map(({ id, name }) => ({ id, name })));
```

### OnlyFans list members

Use `onlyfans:read` and supply one selector. Both calls return a profile map in `data`. Only list requests include a top-level `nextOffset`. Continue until it is null, even if the page contains fewer users than requested.

```ts
const channelId = "ch_of123";
const page = await posttu.onlyfans.listsMembers({
  channelId, listId: "12345", limit: 20, offset: 0,
});
const profiles = await posttu.onlyfans.listsMembers({
  channelId, ids: ["1001", "1002"],
});
```

### OnlyFans Paywalled Mass DM Broadcast

Use `broadcasts.create` with `inbox:write` and explicit audiences. Inspect `data.results` per channel. Read `broadcasts.list` and `broadcasts.progress` with `inbox:read`. Use `cancel` for pending delivery. X, Mastodon and Bluesky also support `edit`, `resume` and `retryFailed`. See the [migration guide](https://docs.posttu.com/guides/creating-a-mass-broadcast).

```ts
const broadcast = await posttu.broadcasts.create({
  channelFilters: [{channelId: "ch_onlyfans_123", platform: "ONLYFANS", list: ["vip_list_id"]}],
  message: "Exclusive weekend set is live!",
  price: 15,
  media: [{item: {id: "med_01", source: "POSTTU"}}],
  mediaPreviewIds: ["med_preview_01"],
});

// Check subscriber counts (GET query parameters)
const counts = await posttu.onlyfans.subscribersCount({
  channelId: "ch_onlyfans_123",
});
```

### Fansly Direct Message & Earnings Summary

```ts
// Send a paid Fansly direct message
await posttu.fansly.conversationsMessageSend({
  channelId: "ch_fansly_123",
  chatId: "chat_987654",
  messageData: {
    fansly: { lockedText: [{ text: "Welcome gift", permissions: [{ price: 10 }] }] },
  },
});

// Fetch Fansly creator earnings summary
const earnings = await posttu.fansly.earningsSummary({
  channelId: "ch_fansly_123",
});
```

### Fanvue Direct Message & Creator Insights

```ts
// Send a Fanvue chat message
await posttu.fanvue.conversationsMessageSend({
  channelId: "ch_fanvue_123",
  chatId: "fv_chat_abc",
  messageData: {
    message: "New VIP bundle just dropped!",
    price: 20,
  },
});

// Fetch Fanvue earnings summary
const summary = await posttu.fanvue.earningsSummary({
  channelId: "ch_fanvue_123",
  creatorUserUuid: "usr_creator_uuid_123",
});
```

### Multi-Channel Post Scheduling

```ts
const created = await posttu.posts.create({
  postDetails: {
    base: {
      text: "Launching our new creator automation toolkit today!",
      timestamp: new Date(Date.now() + 86400000).toISOString(),
      shouldPostImmediately: false,
      media: ["med_banner_01"],
    },
    channels: ["ch_twitter_1", "ch_linkedin_2", "ch_threads_3"],
  },
  isDraft: false,
  autoShiftOnLimit: true,
});

console.log("Scheduled post IDs:", created.data);
```

### Search the inbox

Use `inbox:read` to [search stored items](https://docs.posttu.com/guides/searching-inbox) without marking them read. Keep the same query and use the returned offset until it is null.

```ts
const { data } = await posttu.inbox.search({
  query: "is:unread since:7d refund",
  type: ["COMMENT", "MESSAGE"],
  limit: 20,
});
console.log(data.items, data.applied.warnings, data.nextOffset);
```

### Social Listening

```ts
// Track a brand keyword across platforms
const keyword = await posttu.listening.createKeyword({
  name: "Brand Mentions",
  query: "posttu",
  negativeKeywords: ["hiring", "careers"],
  platforms: ["TWITTER", "REDDIT", "INSTAGRAM"],
});

// Query listening analytics
const analytics = await posttu.listening.analytics({ days: 30 });
```

### Public Social Scrapers (164 Endpoints)

```ts
// TikTok profile & video transcript
const tiktokProfile = await posttu.scrape.tiktok.profile({
  handle: "charlidamelio",
});
const transcript = await posttu.scrape.tiktok.videoTranscript({
  url: "https://www.tiktok.com/@user/video/123456789",
});

// Instagram profile & YouTube video metadata
const igProfile = await posttu.scrape.instagram.profile({ handle: "instagram" });
const ytVideo = await posttu.scrape.youtube.video({
  url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
});

// X/Twitter profile & Reddit subreddit
const xProfile = await posttu.scrape.twitter.profile({ handle: "posttu" });
const subreddit = await posttu.scrape.reddit.subreddit({ subreddit: "SideProject" });
```

### RedGifs clips and publishing status

```ts
const clips = await posttu.redgifs.postsList({
  channelId: "redgifs_abc123",
  order: "best",
  limit: 10,
});
console.log(clips.data.posts, clips.data.nextCursor);

const { data } = await posttu.posts.get("post_abc123");
for (const post of data.posts) {
  console.log(post.id, post.publishing.phase, post.publishing.reason, post.publishing.nextAction);
}
```

Use `new` (default) or `recent` for latest, `old` or `oldest` for oldest first, `best` for the Views ranking, and `trending` for trending clips. Pass `data.nextCursor` with the same order, type and limit for the next page. Deduplicate trending clips by ID across pages.

### Connected platform reads

Use the method on the [endpoint page](https://docs.posttu.com/api-reference/overview#read-connected-accounts-and-posts). Simple lookups and lists use GET. Filtered reports, searches and batches use JSON POST. Existing calls keep their original verb, including GET aliases with fewer options. The SDK never switches verbs on failure.

```ts
await posttu.bluesky.accountMeGet({ channelId });
await posttu.fanvue.followersGet({ channelId: fanvueChannelId, page: 2, size: 15 });
await posttu.fanvue.earnings({
  channelId: fanvueChannelId,
  source: ["subscription", "tip"],
  startDate: "2026-01-01T00:00:00Z",
});
```

Use `posttu.bluesky.postsItem({ channelId, postId })` for one post. Use `posttu.bluesky.postsGet({ channelId, postId: [postId] })` for a batch.

The existing `posttu.onlyfans.subscribersCount({ channelId })` still uses GET.

### Typed Low-Level Requests (`posttu.request`)

Call any documented OpenAPI operation directly with full compile-time checking of path parameters, query parameters, JSON body, and response types:

```ts
const account = await posttu.request("GET", "/api/v1/bluesky/account/me", {
  query: { channelId: "ch_bsky_123" },
});

const keywords = await posttu.request("GET", "/api/v1/inbox/listening/keywords");

const post = await posttu.request("GET", "/api/v1/posts/{id}", {
  params: { id: "post_abc123" },
});
```

---

## Webhook Signature Verification (Svix)

Verify incoming Posttu webhooks in Next.js App Router, Cloudflare Workers, Vercel Edge, Deno, Bun, or Node.js using Web Crypto (`crypto.subtle`) — no extra packages required:

```ts
import {
  verifyWebhookSignature,
  PosttuWebhookVerificationError,
} from "@posttu/sdk";

export async function POST(req: Request): Promise<Response> {
  const payload = await req.text();

  try {
    const event = await verifyWebhookSignature<{
      type: string;
      data: Record<string, unknown>;
    }>({
      payload,
      headers: req.headers,
      secret: process.env.POSTTU_WEBHOOK_SECRET!,
      toleranceSeconds: 300, // 5-minute replay window (default)
    });

    console.log("Verified Posttu event:", event.type);
    return new Response("OK", { status: 200 });
  } catch (err) {
    if (err instanceof PosttuWebhookVerificationError) {
      return new Response(err.message, { status: 400 });
    }
    throw err;
  }
}
```

---

## Error Handling & Retries

A failed HTTP response throws `PosttuApiError`. Inspect `code`, `requestId` and `details` for recovery instructions and item receipts. After a partial or unconfirmed write, check the affected destinations before sending anything again.

GETs and explicitly reviewed POST reads retry network failures and HTTP `429`, `502`, `503` or `504` up to twice by default. The SDK honors `Retry-After`, `retryable: false`, partial results and unconfirmed outcomes. Other requests have zero retries even when the client sets `maxRetries`. A positive per-request `maxRetries` opts into replay. Use it only when the operation is safe to repeat.

Platform requests can fail even with HTTP 200. A malformed response or an explicit failure in the response body is reported as an error. The HTTP status and available request ID are preserved. The request timeout includes reading the response body. If the error body is interrupted, check the destination before repeating a write.

```ts
import { PosttuApiError } from "@posttu/sdk";

try {
  await posttu.broadcasts.create({
    channelFilters: [{channelId: "ch_onlyfans_123", platform: "ONLYFANS", list: ["vip_list_id"]}],
    message: "Hello VIPs!",
  });
} catch (err) {
  if (err instanceof PosttuApiError) {
    console.error({
      status: err.status,
      method: err.method,
      endpoint: err.endpoint,
      code: err.code,
      message: err.message,
      requestId: err.requestId,
      outcome: err.outcome,
      partial: err.partial,
      retryable: err.retryable,
      retryAfterMs: err.retryAfterMs,
      details: err.details,
    });
  }
}
```

---

## Domain Namespaces

| Category | Namespaces |
| --- | --- |
| **Core** | `posts`, `calendar`, `media`, `tags`, `inbox`, `listening`, `broadcasts`, `automations`, `clipper`, `webhooks`, `workflows`, `profile` |
| **Creator Platforms** | `onlyfans`, `fansly`, `fanvue` |
| **Mainstream & Communities** | `twitter`, `instagram`, `linkedin`, `tiktok`, `youtube`, `threads`, `bluesky`, `facebook`, `pinterest`, `reddit`, `snapchat`, `mastodon`, `googleBusiness`, `redgifs` |
| **Public Scrapers** | `scrape` (164 ops across `tiktok`, `instagram`, `youtube`, `twitter`, `reddit`, `linkedin`, `facebook`, `github`, `google`, `rumble`, `truthsocial`, `threads`, `bluesky`, `pinterest`, `twitch`, `appleMusic`, `spotify`, `soundcloud`, `kwai`, `kick`, `snapchat`, `amazon`, plus `linktree`, `komi`, `pillar`, `linkbio`, `linkme`) |

---

## AI Agents & MCP Server

Connecting Claude, Cursor, OpenAI, or custom AI agents to Posttu? Use the hosted **[Posttu MCP Server](https://docs.posttu.com/mcp-server)** alongside `@posttu/sdk`.

---

## Links

- **Website:** [https://posttu.com](https://posttu.com)
- **Documentation:** [https://docs.posttu.com](https://docs.posttu.com)
- **SDK Reference:** [https://docs.posttu.com/sdk](https://docs.posttu.com/sdk)
- **MCP Server:** [https://docs.posttu.com/mcp-server](https://docs.posttu.com/mcp-server)
- **GitHub:** [https://github.com/posttu/posttu-sdk](https://github.com/posttu/posttu-sdk)

## Workspace webhooks

Use `client.webhooks.events()`, `messages({ event })`, `list(query)`, `get(id)`, `create({ url, events })`, `update(id, changes)` and `delete(id)`. Recent payloads require `webhooks:messages`, metadata reads require `webhooks:read` and changes require `webhooks:write`. [Delivery and verification](https://docs.posttu.com/webhooks/subscriptions).

## License

[MIT](./LICENSE) © Posttu

## Upload and verify a file

Use `posts:write` and `posts:read`. Given a browser File and an initialized client, this helper requests an upload, PUTs the bytes, finalizes and waits for `LIVE`. It stops after two minutes by default. If an error carries a `mediaId`, check that ID before starting another upload.

```ts
const { mediaId } = await posttu.uploadMedia(file, {
  meta: { isNsfw: true }, // Include for 18+ files to apply the library tag.
  filename: file.name,
  extension: file.name.split(".").pop()!,
  contentType: file.type,
  sessionId: crypto.randomUUID()
});
await posttu.posts.create({
  isDraft: true,
  postDetails: { base: { text: "Preview", media: [mediaId] }, channels: [channelId] }
});
```

For separate steps use `posttu.media.upload(input)`, PUT raw bytes using the returned headers without authentication, then `posttu.media.finalize({ mediaIds: [mediaId] })` and `posttu.media.status(mediaId)`. Unified DMs require `inbox:write`. Use `messageData: { message: "Hello", media: [{ item: { id: mediaId, source: "POSTTU" }, order: 0 }] }`. Omit either field for a text-only or media-only message.

Post creation, upload URL requests and direct sends default to zero retries. For post creation and unified sends pass `{ headers: { "Idempotency-Key": requestId } }` as the second argument. Reuse it only for the same request. Inspect history after an ambiguous or partial send.

### Confirm delivery

Use `posts:read` to check each ID after a `posts:write` request. Keep a stable idempotency key per logical submission and supply it as `{ headers: { "Idempotency-Key": key } }` in the second argument of `posts.create`. The SDK avoids automatic create replays by default. On HTTP 409, save the IDs and outcomes in `PosttuApiError.details` and reconcile each one before another write.

```ts
const result = await posttu.posts.waitForPublish("post_123", { timeoutMs: 120_000 });
console.log(result.outcome, result.statusUrl, result.post?.publishing);
const page = await posttu.posts.list({ phase: "delayed", limit: 100 });
for (const target of page.data) console.log(target.id, target.publishing.nextAction);
```

The helper reads the requested destination immediately. It backs off between reads and honors `checkAfter` and `Retry-After`. The default budget is 120 seconds. Pass an `AbortSignal` as `signal` to cancel. Outcomes are `published`, `stopped` for a terminal state or a required action, `unconfirmed` for an uncertain or unreadable result and `timeout` for an expired wait. The last known post is null if the first read never succeeded. Authentication errors still throw. [Track publishing and retries](https://docs.posttu.com/guides/publishing-status).

## Publishing a release

After merging the version and lockfile update, run **Publish verified package** from the GitHub Actions tab on `main`. It installs locked dependencies, checks types, builds and tests the package, then publishes it with npm provenance. Configure the package's npm trusted publisher for this repository and `publish.yml`, or use a scoped `NPM_TOKEN` Actions secret. Never commit registry credentials.
