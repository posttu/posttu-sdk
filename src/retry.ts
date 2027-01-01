import { clipperPolicies, type ClipperPolicy } from "./generated/namespaces";
import type { PosttuPathForMethod } from "./generated/openapi";

// Review the operation itself. A GET on the same path does not make a POST safe to replay.
const POST_READS = new Set<string>([
	"/api/v1/posts",
	"/api/v1/calendar",
	"/api/v1/inbox/message-history",
	"/api/v1/inbox/search",
	"/api/v1/profile/overview",
	"/api/v1/bluesky/account/me",
	"/api/v1/bluesky/posts/list",
	"/api/v1/facebook/account/me",
	"/api/v1/facebook/posts/list",
	"/api/v1/fansly/account/me",
	"/api/v1/fansly/posts/list",
	"/api/v1/fanvue/account/me",
	"/api/v1/fanvue/posts/list",
	"/api/v1/google-business/account/me",
	"/api/v1/instagram/account/me",
	"/api/v1/instagram/posts/list",
	"/api/v1/linkedin/account/me",
	"/api/v1/linkedin/posts/list",
	"/api/v1/mastodon/account/me",
	"/api/v1/mastodon/posts/list",
	"/api/v1/onlyfans/account/me",
	"/api/v1/onlyfans/posts/list",
	"/api/v1/onlyfans/lists/members",
	"/api/v1/pinterest/account/me",
	"/api/v1/pinterest/posts/list",
	"/api/v1/reddit/account/me",
	"/api/v1/reddit/posts/list",
	"/api/v1/redgifs/account/me",
	"/api/v1/redgifs/posts/list",
	"/api/v1/snapchat/account/me",
	"/api/v1/threads/account/me",
	"/api/v1/threads/posts/list",
	"/api/v1/tiktok/account/me",
	"/api/v1/tiktok/posts/list",
	"/api/v1/twitter/account/me",
	"/api/v1/twitter/posts/list",
	"/api/v1/youtube/account/me",
	"/api/v1/youtube/posts/list",
] satisfies PosttuPathForMethod<"POST">[]);

const clipperPaths = Object.entries(clipperPolicies)
	.filter(([key]) => key.includes("{"))
	.map(([key, policy]) => {
		const route = key.split("/").map((part) => part.startsWith("{") ? "[\\w-]+" : part).join("/");
		return { match: new RegExp(`^${route}$`), policy };
	});

/** Accept a typed request template or the concrete path from the CLI or a receipt. */
export function clipperPolicy(method: string, path: string): ClipperPolicy | undefined {
	if (!path.startsWith("/api/v1/clipper/")) return undefined;
	const key = `${method} ${path}`;
	return clipperPolicies[key] ?? clipperPaths.find(({ match }) => match.test(key))?.policy;
}

/** Whether a v1 operation qualifies for automatic read retries in the SDK and CLI. */
export function isPosttuRead(method: string, path: string): boolean {
	return method === "GET" || (method === "POST" && (POST_READS.has(path) || clipperPolicy(method, path)?.effect === "read"));
}

/** Every v1 platform namespace has a reviewed account read. */
export function isPlatformPath(path: string): boolean {
	const prefix = /^\/api\/v1\/[^/]+(?=\/)/.exec(path)?.[0];
	return prefix !== undefined && POST_READS.has(prefix + "/account/me");
}
