/* eslint-disable */
// Auto-generated from the Posttu OpenAPI 3.1 specification.
// Run `npm run generate` to regenerate.

export type AccountMediaBundle = {
	id: string;
	accountId: string;
	previewId?: unknown;
	preview?: {
		id: string;
		type: number;
		status: number;
		accountId: string;
		mimetype: string;
		flags: number;
		filename: string;
		location: string;
		width: number;
		height: number;
		metadata: string;
		updatedAt: number;
		createdAt: number;
		variants: Array<{
			id: string;
			type: number;
			status: number;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		}>;
		variantHash: Record<string, unknown>;
		locations: Array<{
			locationId: string;
			location: string;
		}>;
	} | null;
	permissionFlags: number;
	price?: number;
	createdAt: number;
	deletedAt?: unknown;
	deleted: boolean;
	accountMediaIds: Array<string>;
	bundleContent: Array<{
		accountMediaId: string;
		pos: number;
	}>;
	permissions: {
		permissionFlags: Array<{
			id?: string;
			flags: number;
			verificationFlags?: number | null;
			metadata?: string | null;
			validAfter?: number | null;
			validBefore?: number | null;
			price?: number;
			type?: number;
		}>;
		accountPermissionFlags?: {
			flags: number;
			metadata?: string;
		} | null;
	};
	likeCount?: number;
	whitelist: Array<{
		accountId: string;
		permissionFlags: number;
	}>;
	tags?: Array<unknown>;
	purchased: boolean;
	whitelisted: boolean;
	accountPermissionFlags: number;
	access: boolean;
	saleStats?: {
		sales: number;
		total: number;
		pending: number;
	} | null;
};

export type ApiChannelEntry = (ApiChannelOverride & {
	channelId: string;
});

export type ApiChannelOverride = {
	text?: string;
	richText?: string | null;
	title?: string | null;
	firstComment?: string | null;
	media?: Array<string>;
	timestamp?: string | null;
	postType?: "singleImage" | "singleVideo" | "short" | "carousel" | "story" | "post" | "link" | "text" | "poll" | "spotlight" | "savedStory" | "reel" | "document" | "article" | "multiImage" | "thread";
	poll?: (ApiPoll & unknown);
	other?: (OtherPlatformSettings & unknown);
};

export type ApiCreatePost = {
	postDetails: ApiPostDetails;
	isDraft?: boolean;
	autoShiftOnLimit?: boolean;
};

export type ApiPoll = {
	options: Array<ApiPollOption>;
	duration: ApiPollDuration;
	isQuiz?: boolean | null;
	correctIndex?: number | null;
	status?: "ongoing" | "closed";
};

export type ApiPollDuration = {
	days: number;
	hours: number;
	minutes: number;
};

export type ApiPollOption = {
	value: string;
	votes?: number;
};

export type ApiPostBaseConfig = {
	text?: string;
	richText?: string | null;
	title?: string | null;
	firstComment?: string | null;
	media?: Array<string>;
	publishDeadline?: string | null;
	timestamp?: string | null;
	shouldPostImmediately?: boolean;
	useNextSlot?: boolean;
	isNsfw?: boolean;
	postType?: "singleImage" | "singleVideo" | "short" | "carousel" | "story" | "post" | "link" | "text" | "poll" | "spotlight" | "savedStory" | "reel" | "document" | "article" | "multiImage" | "thread";
	assignedApprovers?: Array<string>;
	requireAllApprovers?: boolean;
	generateShortLink?: boolean;
	thread?: Array<ApiThreadItem>;
	poll?: ApiPoll;
	other?: OtherPlatformSettings;
};

export type ApiPostDetails = {
	base: ApiPostBaseConfig;
	channels: (Record<string, ApiChannelOverride> | Array<string> | Array<ApiChannelEntry>);
};

export type ApiThreadItem = {
	text?: string;
	richText?: string | null;
	media?: Array<string>;
};

export type ApiUpdatePost = {
	text?: string;
	richText?: string | null;
	title?: string | null;
	firstComment?: string | null;
	media?: Array<string>;
	timestamp?: string | null;
	isNsfw?: boolean;
	postType?: "singleImage" | "singleVideo" | "short" | "carousel" | "story" | "post" | "link" | "text" | "poll" | "spotlight" | "savedStory" | "reel" | "document" | "article" | "multiImage" | "thread";
	poll?: (ApiPoll & unknown);
	other?: (OtherPlatformSettings & unknown);
	thread?: Array<ApiThreadItem>;
};

export type ApiUpdatePostWithId = (ApiUpdatePost & {
	id: string;
});

export type ApprovePost = {
	postIds: Array<string>;
	scheduleMode?: "SCHEDULE_APPROVED" | "WAIT_FOR_ALL";
	clientTxId?: string;
};

export type BlueskyAuthUserGetMeResponse = {
	success: boolean;
	data: BlueskyProfile;
};

export type BlueskyAuthUserListsResponse = {
	success: boolean;
	data: BlueskyListsResponse;
};

export type BlueskyBaseInput = {
	channelId: string;
};

export type BlueskyBlockInput = {
	channelId: string;
	userId: string;
	unblock: boolean;
};

export type BlueskyConversationListResponse = {
	success: boolean;
	data: BlueskyConversationsResponse;
};

export type BlueskyConversationMessagesInput = {
	channelId: string;
	conversationId: string;
	limit?: number;
	cursor?: string;
};

export type BlueskyConversationMessagesResponse = {
	success: boolean;
	data: BlueskyMessagesResponse;
};

export type BlueskyConversationsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type BlueskyConversationsResponse = {
	convos: Array<BlueskyConvo>;
	cursor?: string;
	[key: string]: unknown;
} | null;

export type BlueskyConvo = {
	id?: string;
	rev?: string;
	members?: Array<BlueskyProfile>;
	lastMessage?: unknown;
	unreadCount?: number;
	muted?: boolean;
	status?: string;
	[key: string]: unknown;
};

export type BlueskyConvoMessage = {
	id?: string;
	rev?: string;
	text?: string;
	sentAt?: string;
	sender?: {
		did?: string;
	};
	embed?: unknown;
	[key: string]: unknown;
};

export type BlueskyCreateCommentInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
};

export type BlueskyDeleteCommentInput = {
	channelId: string;
	externalCommentId: string;
	externalPostId?: string;
};

export type BlueskyDeletePostsInput = {
	channelId: string;
	postIds: Array<string>;
};

export type BlueskyFeedItem = {
	post: BlueskyPostView;
	reply?: unknown;
	reason?: unknown;
	feedContext?: string;
};

export type BlueskyFeedResponse = {
	feed: Array<BlueskyFeedItem>;
	cursor?: string;
	[key: string]: unknown;
} | null;

export type BlueskyFindPostsInput = {
	channelId: string;
	postUrls: Array<string>;
};

export type BlueskyGetCommentsInput = {
	channelId: string;
	externalPostId: string;
	depth?: number;
	directRepliesOnly?: boolean;
};

export type BlueskyGetPostsInput = {
	channelId: string;
	postId: Array<string>;
};

export type BlueskyHideCommentInput = {
	channelId: string;
	externalCommentId: string;
	externalPostId: string;
};

export type BlueskyLikePostInput = {
	channelId: string;
	externalPostId: string;
	cid?: string;
};

export type BlueskyList = {
	uri?: string;
	cid?: string;
	name?: string;
	purpose?: string;
	description?: string;
	listItemCount?: number;
	indexedAt?: string;
	creator?: BlueskyProfile;
	[key: string]: unknown;
};

export type BlueskyListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type BlueskyListsResponse = {
	lists: Array<BlueskyList>;
	cursor?: string;
	[key: string]: unknown;
} | null;

export type BlueskyMentionsInput = {
	channelId: string;
	handle: string;
	since?: string;
	until?: string;
	sort?: "latest" | "top";
	limit?: number;
	maxPages?: number;
};

export type BlueskyMentionsResponse = {
	posts: Array<BlueskyPostView>;
	hitsTotal: number;
	hitsTotalSource?: "provider" | "collected";
	cursor?: string;
	hasMore?: boolean;
} | null;

export type BlueskyMessagesResponse = {
	messages: Array<BlueskyConvoMessage>;
	cursor?: string;
	[key: string]: unknown;
} | null;

export type BlueskyMutationResult = {
	uri: string;
	cid: string;
	commit?: {
		cid: string;
		rev: string;
	};
	validationStatus?: string;
	[key: string]: unknown;
};

export type BlueskyMuteAcknowledgement = {
	success: true;
	status?: number;
	headers?: Record<string, unknown>;
	[key: string]: unknown;
} | null;

export type BlueskyPostCommentCreateResponse = {
	success: boolean;
	data: (BlueskyMutationResult & Record<string, unknown> | null);
};

export type BlueskyPostCommentDeleteResponse = {
	success: boolean;
	data: (BlueskyMutationResult | BlueskyRecordDeleteResult | null);
};

export type BlueskyPostCommentGetResponse = {
	success: boolean;
	data: Array<BlueskyPostView> | null;
};

export type BlueskyPostCommentHideResponse = {
	success: boolean;
	data: (BlueskyMutationResult & Record<string, unknown> | null);
};

export type BlueskyPostCommentReportResponse = {
	success: boolean;
	data: BlueskyReportResult;
};

export type BlueskyPostDeleteResponse = {
	success: boolean;
	data: Array<{
		success: true;
		data: BlueskyRecordDeleteResult;
		localSuccess?: boolean;
	}> | null;
};

export type BlueskyPostGetResponse = {
	success: boolean;
	data: BlueskyPostsResponse;
};

export type BlueskyPostGlobalFindResponse = {
	success: boolean;
	data: BlueskyPostsResponse;
};

export type BlueskyPostGlobalLikeResponse = {
	success: boolean;
	data: Array<{
		success: true;
		data: BlueskyMutationResult;
	}> | null;
};

export type BlueskyPostLikeResponse = {
	success: boolean;
	data: (BlueskyMutationResult & Record<string, unknown> | null);
};

export type BlueskyPostListResponse = {
	success: boolean;
	data: BlueskyPostsListResponse;
};

export type BlueskyPostRepostResponse = {
	success: boolean;
	data: (BlueskyMutationResult & Record<string, unknown> | null);
};

export type BlueskyPostSummary = {
	id?: string;
	platform?: string;
	text?: string;
	mediaUrls?: Array<string>;
	url?: string;
	createdAt?: string;
	stats?: {
		likes?: number;
		comments?: number;
		shares?: number;
	};
	raw?: unknown;
	[key: string]: unknown;
};

export type BlueskyPostView = {
	uri?: string;
	cid?: string;
	author?: BlueskyProfile;
	record?: Record<string, unknown>;
	embed?: unknown;
	replyCount?: number;
	repostCount?: number;
	likeCount?: number;
	quoteCount?: number;
	bookmarkCount?: number;
	indexedAt?: string;
	labels?: Array<unknown>;
	[key: string]: unknown;
};

export type BlueskyPostsListResponse = {
	posts: Array<BlueskyPostSummary>;
	nextCursor?: string | null;
	hasMore: boolean;
	total: number;
	raw?: unknown;
} | null;

export type BlueskyPostsResponse = {
	posts: Array<BlueskyPostView>;
	cursor?: string;
	[key: string]: unknown;
} | null;

export type BlueskyProfile = {
	did?: string;
	handle?: string;
	displayName?: string;
	description?: string;
	avatar?: string;
	banner?: string;
	followersCount?: number;
	followsCount?: number;
	postsCount?: number;
	associated?: unknown;
	labels?: Array<unknown>;
	indexedAt?: string;
	createdAt?: string;
	[key: string]: unknown;
} | null;

export type BlueskyRecordDeleteResult = {
	commit?: {
		cid: string;
		rev: string;
	};
	[key: string]: unknown;
};

export type BlueskyReportCommentInput = {
	channelId: string;
	externalCommentId: string;
	reason: string;
	details: string;
};

export type BlueskyReportResult = {
	id: number;
	reasonType?: string;
	reason?: string;
	subject?: Record<string, unknown>;
	reportedBy?: string;
	createdAt?: string;
	[key: string]: unknown;
} | null;

export type BlueskySendMessageInput = {
	channelId: string;
	chatId: string;
	messageData: (CreateMessage & unknown);
};

export type BlueskySentMessage = (BlueskyConvoMessage & {
	id: string;
	localSuccess?: boolean;
	[key: string]: unknown;
} | null);

export type BlueskyUserActionInput = {
	channelId: string;
	userId: string;
};

export type BlueskyUserBlockResponse = {
	success: boolean;
	data: (BlueskyMutationResult | {
		unblocked: true;
	} | BlueskyRecordDeleteResult | null);
};

export type BlueskyUserFeedResponse = {
	success: boolean;
	data: BlueskyFeedResponse;
};

export type BlueskyUserMentionsResponse = {
	success: boolean;
	data: BlueskyMentionsResponse;
};

export type BlueskyUserMessageSendResponse = {
	success: boolean;
	data: BlueskySentMessage;
};

export type BlueskyUserMuteResponse = {
	success: boolean;
	data: BlueskyMuteAcknowledgement;
};

export type BlueskyUserUnblockResponse = {
	success: boolean;
	data: ({
		unblocked: true;
	} | BlueskyRecordDeleteResult | null);
};

export type BlueskyUserUnmuteResponse = {
	success: boolean;
	data: (BlueskyMuteAcknowledgement & unknown);
};

export type BulkPostItem = {
	postType?: "singleVideo" | "carousel";
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	channelId: string;
	text?: string | null;
	title?: string | null;
	mediaUrl?: string | null;
	mediaId?: string | null;
	timestamp: (string | string);
	postImmediately?: boolean;
	other?: (OtherPlatformSettings & unknown);
};

export type BulkStatusPost = {
	channelId: string;
	publishing: PublishingSummary;
	statusUrl: string;
	id: string;
	text: string | null;
	title?: string | null;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	postStatus: string;
	scheduledFor: string | null;
	failureReason?: string | null;
	media: Array<{
		id: string;
		storageId: string;
	}>;
};

export type BulkUploadPosts = {
	posts: Array<BulkPostItem>;
	isDraft?: boolean;
};

export type CalendarGroupedResponse = {
	data: {
		raw: Array<CalendarPostItem>;
		grouped: Record<string, Array<CalendarPostItem>>;
	};
	nextCursor?: string | null;
	success: boolean;
	error?: string;
};

export type CalendarPostItem = (PostItem & {
	channel?: PostChannel;
});

export type ClipperCapabilitiesResult = {
	profile: "api" | "simple" | "full";
	actions: Array<{
		name: string;
		method: "GET" | "POST" | "DELETE";
		path: string;
		scopes: Array<string>;
		effect: "read" | "write" | "paid";
	}>;
	styles: Array<"bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none">;
	modes: Array<"clips" | "transcript" | "both">;
	aspects: Array<"9:16" | "16:9" | "1:1" | "4:5">;
	layouts: Array<"fit" | "fill" | "split" | "auto">;
	limits: {
		projectPage: number;
		sourcePage: number;
		presetPage: number;
		excerptWords: number;
	};
};

export type ClipperError = {
	success: false;
	code: "INVALID_INPUT" | "UNAUTHORIZED" | "PAYMENT_REQUIRED" | "FORBIDDEN" | "NOT_FOUND" | "CONFLICT" | "RATE_LIMITED" | "UNAVAILABLE" | "INTERNAL_ERROR";
	error: string;
	retryable: boolean;
	recovery: string;
	fields?: Array<{
		path: string;
		message: string;
	}>;
};

export type ClipperEstimateResult = {
	estimateId: string;
	action: "start" | "suggest" | "reframe" | "retry" | "translate" | "visual";
	mediaId: string;
	projectId: (string | null);
	revision: (number | null);
	jobVersion: (number | null);
	cutId: (string | null);
	operationId: (string | null);
	duration: number;
	speechCredits: number;
	reuseStatus: "cached" | "required" | "not_needed";
	analysisEstimate: number;
	frameSamples: number;
	maxCredits: number;
	canEnforceCap: true;
	status: "quoted" | "pending" | "approved" | "declined" | "consumed" | "expired";
	approvalId: (string | null);
	expiresAt: string;
	reviewPath: (string | null);
};

export type ClipperEvent = (ClipperProjectReadyEvent | ClipperRenderReadyEvent | ClipperJobFailedEvent | ClipperJobSkippedEvent | ClipperJobCanceledEvent);

export type ClipperExportTranscriptResult = {
	projectId: string;
	revision: number;
	format: "txt" | "srt" | "vtt" | "json";
	exportId: string;
	cutId: (string | null);
	translation: ("en" | "es" | "fr" | "de" | "pt" | "it" | "nl" | "pl" | "ru" | "uk" | "sv" | "tr" | "ar" | "he" | "hi" | "ja" | "ko" | "zh" | "vi" | "id" | null);
	timeline: "recording" | "edited";
	representation: "text" | "subtitles" | "timed-words" | "translated-subtitles";
	filename: string;
	expiresAt: string;
	bytes: number;
};

export type ClipperGetOperationResult = {
	operationId: string;
	action: "create_clipper_story" | "import_clipper_source" | "cancel_clipper_import" | "edit_clipper_project" | "apply_clipper_variants" | "create_clipper_drafts" | "render_clipper_cut" | "cancel_clipper_job" | "delete_clipper_project" | "start_clipper" | "suggest_clipper_cuts" | "reframe_clipper_cut" | "translate_clipper_captions" | "search_clipper_video" | "update_clipper_translation" | "retry_clipper_job";
	status: "queued" | "processing" | "ready" | "failed" | "skipped" | "canceled" | "rendering" | "deleted";
	projectId: (string | null);
	sourceProjectId?: string;
	inputRevision: (number | null);
	revision: (number | null);
	jobVersion: (number | null);
	cutId: (string | null);
	mediaId: (string | null);
	targetOperationId: (string | null);
	changes: Array<{
		cutId: string;
		before?: {
			start: number;
			end: number;
			status: "suggested" | "kept" | "rejected";
		};
		after?: {
			start: number;
			end: number;
			status: "suggested" | "kept" | "rejected";
		};
		omittedWords?: number;
		render?: {
			aspect: "9:16" | "16:9" | "1:1" | "4:5";
			reused: boolean;
		};
	}>;
	drafts?: Array<{
		cutId: string;
		channelId: string;
		postId: string;
		mediaId: string;
		status: "draft";
	}>;
	correctionCount: number;
	billing?: {
		estimateId: string;
		maxCredits: number;
		chargedCredits: number;
		status: "reserved" | "settling" | "settled" | "released" | "review";
	};
	needsRecovery: boolean;
	createdAt: string;
	updatedAt: string;
	pollAfterSeconds: (number | null);
	resumeWithSameKey?: true;
	reviewPath: ((string | "/dashboard/clipper?agents=activity") | null);
};

export type ClipperGetPerformanceResult = {
	projectId: string;
	revision: number;
	ageDays: 1 | 7 | 28;
	metricId: "views" | "likes" | "comments" | "shares" | "watchTime";
	metricLabels: {
		views?: "Views" | "Impressions";
		likes?: "Likes" | "Reactions" | "Favorites" | "Score";
		comments?: "Comments" | "Replies";
		shares?: "Shares" | "Crossposts" | "Reposts";
		watchTime?: "Minutes watched" | "Seconds watched" | "View time";
	};
	channels: Array<{
		channelId: string;
		platform: string;
	}>;
	channelId: (string | null);
	channelCoverage: {
		observedPosts: number;
		eligiblePosts: number;
	};
	summary: {
		keptIdeas: number;
		keptExports: number;
		unverifiedExports: number;
		drafts: number;
		publishedPosts: number;
		publishedIdeas: number;
	};
	limitedPosts: boolean;
	comparisonPostLimit: (250 | null);
	page: number;
	pageCount: number;
	items: Array<{
		cutId: string;
		mediaId: string;
		revision: number;
		duration: number;
		band: "under30" | "from30" | "over60" | "over90" | "over180";
		postId: (string | null);
		postStatus: ("PENDING" | "PROCESSING" | "SCHEDULED" | "FAILED" | "PUBLISHED" | "CANCELED" | "DRAFT" | "REJECTED" | null);
		publishedAt: (string | null);
		promotion: ("Paid partnership" | "Paid reach" | "Own brand" | null);
		snapshotDay: (string | null);
		measurement: "unpublished" | "unknownDate" | "pending" | "unavailable" | "observed";
		value: (number | null);
		comparison: ({
			sampleSize: number;
			eligibleIdeas: number;
			median: (number | null);
		} | null);
	}>;
	caveats: Array<"Publication is day zero in UTC. Missing readings are unknown." | "Comparisons use the first eligible post per idea in the same channel and duration band. Known promotions are excluded. Results cannot establish cause." | "A median requires three or more observations covering at least two thirds of eligible ideas.">;
};

export type ClipperGetProjectResult = {
	projectId: string;
	mediaId: string;
	title: (string | null);
	duration: (number | null);
	status: "queued" | "processing" | "ready" | "failed" | "skipped" | "canceled" | "rendering";
	stage: string;
	revision: number;
	jobVersion: number;
	operationId: (string | null);
	needsRecovery: boolean;
	reviewPath: string;
	cuts: Array<{
		cutId: string;
		status: "suggested" | "kept" | "rejected";
		start: number;
		end: number;
		previousSearch: boolean;
		variantOf?: string;
		compactExport?: true;
		translation?: {
			language: "en" | "es" | "fr" | "de" | "pt" | "it" | "nl" | "pl" | "ru" | "uk" | "sv" | "tr" | "ar" | "he" | "hi" | "ja" | "ko" | "zh" | "vi" | "id";
			status: "review" | "approved";
			enabled: boolean;
		};
		visualMatch?: true;
		aspect: "9:16" | "16:9" | "1:1" | "4:5";
		layout: "fit" | "fill" | "split" | "auto";
		captions: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
	}>;
	renders: Array<{
		cutId: string;
		mediaId: string;
		revision: number;
		duration: number;
	}>;
	rendersTruncated: boolean;
};

export type ClipperGetTranslationResult = {
	projectId: string;
	revision: number;
	cutId: string;
	jobVersion: number;
	language: "en" | "es" | "fr" | "de" | "pt" | "it" | "nl" | "pl" | "ru" | "uk" | "sv" | "tr" | "ar" | "he" | "hi" | "ja" | "ko" | "zh" | "vi" | "id";
	status: "review" | "approved";
	enabled: boolean;
	totalLines: number;
	firstLine: number;
	nextLine: (number | null);
	fingerprint: string;
	lines: Array<{
		line: number;
		start: number;
		end: number;
		source: (string | null);
		translation: (string | null);
	}>;
};

export type ClipperGetVisualMatchesResult = {
	projectId: string;
	revision: number;
	jobVersion: number;
	items: Array<{
		cutId: string;
		start: number;
		end: number;
		at: number;
		sampledFrames: number;
		description: (string | null);
	}>;
};

export type ClipperJobCanceledEvent = {
	eventId: string;
	type: "clipper.job.canceled";
	timestamp: string;
	projectId: string;
	operationId: (string | null);
	revision: number;
	status: "canceled";
	cutId: (string | null);
	mediaId: null;
};

export type ClipperJobFailedEvent = {
	eventId: string;
	type: "clipper.job.failed";
	timestamp: string;
	projectId: string;
	operationId: (string | null);
	revision: number;
	status: "failed";
	cutId: (string | null);
	mediaId: null;
};

export type ClipperJobSkippedEvent = {
	eventId: string;
	type: "clipper.job.skipped";
	timestamp: string;
	projectId: string;
	operationId: (string | null);
	revision: number;
	status: "skipped";
	cutId: (string | null);
	mediaId: null;
};

export type ClipperListDraftChannelsResult = {
	projectId: string;
	revision: number;
	items: Array<{
		channelId: string;
		platform: string;
		username: (string | null);
		displayName: (string | null);
		formats: Array<{
			aspect: "9:16" | "16:9" | "1:1" | "4:5";
			compactExport: boolean;
			width: number;
			height: number;
			min: (number | null);
			max: (number | null);
		}>;
	}>;
	nextCursor: (string | null);
};

export type ClipperListEpisodesResult = {
	show: (string | null);
	truncated: boolean;
	episodes: Array<{
		episodeKey: string;
		kind: "audio" | "video";
		title: (string | null);
		duration: (number | null);
		publishedAt: (string | null);
		artwork: ("show" | "episode" | null);
	}>;
};

export type ClipperListPresetsResult = {
	items: Array<{
		presetId: string;
		version: number;
		name: string;
		aspect: "9:16" | "16:9" | "1:1" | "4:5";
		layout: "fit" | "fill" | "split" | "auto";
		captions: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
		captionMotion: "none" | "pop" | "rise" | "reveal";
		color: string;
	}>;
	nextCursor: (string | null);
};

export type ClipperListProjectsResult = {
	items: Array<{
		projectId: string;
		mediaId: string;
		title: (string | null);
		duration: (number | null);
		status: "queued" | "processing" | "ready" | "failed" | "skipped" | "canceled" | "rendering";
		stage: string;
		revision: number;
		jobVersion: number;
		operationId: (string | null);
		needsRecovery: boolean;
		reviewPath: string;
	}>;
	nextCursor: (string | null);
};

export type ClipperListRulesResult = {
	items: Array<{
		ruleId: string;
		name: (string | null);
		channelIds: Array<string>;
		thresholdSeconds: number;
		comparison: "over" | "at_least";
		perRunCredits: number;
		monthlyCredits: number;
		mode: "clips" | "transcript" | "both";
		status: "paused" | "active";
		version: number;
		reviewPath: string;
	}>;
	nextCursor: (string | null);
	channels: Array<{
		channelId: string;
		platform: string;
		username: (string | null);
		displayName: (string | null);
	}>;
	nextChannelCursor: (string | null);
};

export type ClipperListSourcesResult = {
	items: Array<{
		mediaId: string;
		kind: "video" | "audio";
		title: (string | null);
		duration: (number | null);
		reuseProjectId: (string | null);
	}>;
	nextCursor: (string | null);
};

export type ClipperListWebhooksResult = {
	items: Array<{
		subscriptionId: string;
		origin: string;
		events: Array<"clipper.project.ready" | "clipper.render.ready" | "clipper.job.failed" | "clipper.job.skipped" | "clipper.job.canceled">;
		status: "pending" | "enabled" | "paused" | "removed";
		createdAt: string;
		updatedAt: string;
	}>;
};

export type ClipperPrepareDraftsResult = {
	projectId: string;
	revision: number;
	jobVersion: number;
	items: Array<{
		channelId: string;
		platform: string;
		username: (string | null);
		displayName: (string | null);
		cutId: string;
		aspect: "9:16" | "16:9" | "1:1" | "4:5";
		format: "reel" | "shorts" | "spotlight" | "post";
		mediaId: (string | null);
		duration: number;
		copy: (string | null);
		copyLimit: number;
		title: (string | null);
		isNsfw: boolean;
		issues: Array<"missing_render" | "review_copy" | "review_format">;
	}>;
	quotas: Array<{
		date: string;
		timeZone: string;
		channelIds: Array<string>;
		limit: (number | null);
		used: number;
		proposed: number;
		overLimit: boolean;
	}>;
	ready: boolean;
	fingerprint: (string | null);
};

export type ClipperPrepareStoryResult = {
	sourceProjectId: string;
	revision: number;
	title: string;
	aspect: "9:16" | "16:9" | "4:5" | "1:1";
	jobVersion: number;
	duration: number;
	passages: Array<{
		cutId: string;
		start: number;
		end: number;
		outputStart: number;
		outputEnd: number;
		retainedSpans: number;
	}>;
	fingerprint: string;
};

export type ClipperPrepareVariantsResult = {
	projectId: string;
	revision: number;
	jobVersion: number;
	newCount: number;
	fingerprint: (string | null);
	items: Array<{
		parentId: string;
		cutId: string;
		aspect: "9:16" | "16:9" | "1:1" | "4:5";
		layout: "fit" | "fill" | "split" | "auto";
		captions: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
		compactExport: boolean;
		width: number;
		height: number;
		start: number;
		end: number;
		duration: number;
		existing: boolean;
	}>;
};

export type ClipperPreviewDeletionResult = {
	projectId: string;
	revision: number;
	jobVersion: number;
	preview: string;
	expiresAt: string;
	removes: {
		cuts: number;
		clearances: number;
		transcript: boolean;
	};
	retains: {
		recording: true;
		exports: number;
		draftBatches: number;
		posts: true;
	};
};

export type ClipperPreviewRuleResult = {
	fingerprint: string;
	channelIds: Array<string>;
	thresholdSeconds: number;
	comparison: "over" | "at_least";
	perRunCredits: number;
	monthlyCredits: number;
	mode: "clips" | "transcript" | "both";
	decisions: Array<"eligible" | "below_threshold" | "too_long" | "verify_duration" | "derivative">;
	transcriptionCredits: number;
	analysisExtra: boolean;
	exceedsPublicationLimit: boolean;
};

export type ClipperProjectReadyEvent = {
	eventId: string;
	type: "clipper.project.ready";
	timestamp: string;
	projectId: string;
	operationId: (string | null);
	revision: number;
	status: "ready";
	cutId: (string | null);
	mediaId: null;
};

export type ClipperReadExcerptResult = {
	projectId: string;
	revision: number;
	cutId: (string | null);
	timeline: "recording" | "edited";
	words: Array<{
		index: number;
		start: number;
		end: number;
		speaker: (number | null);
		text: (string | null);
		mask: ("skip" | "mute" | "beep" | "partial" | "redacted" | null);
	}>;
	warnings: Array<string>;
	question: ({
		start: number;
		end: number;
		speaker: (number | null);
		addedSeconds: number;
		exceedsLimit: boolean;
		manual: boolean;
		warnings: Array<string>;
		words: Array<{
			index: number;
			start: number;
			end: number;
			speaker: (number | null);
			text: (string | null);
			mask: ("skip" | "mute" | "beep" | "partial" | "redacted" | null);
		}>;
		truncated: boolean;
	} | null);
	nextCursor: (string | null);
};

export type ClipperReadExportResult = {
	exportId: string;
	offsetBytes: number;
	text: string;
	nextCursor: (string | null);
};

export type ClipperReadSourceMapResult = {
	projectId: string;
	revision: number;
	jobVersion: number;
	kind: "story" | "live" | "audio" | "podcast" | "video";
	sourceProjectId: (string | null);
	sourceRevision: (number | null);
	markers: Array<{
		at: number;
	}>;
	spans: Array<{
		cutId: string;
		start: number;
		end: number;
		outputStart: number;
		outputEnd: number;
	}>;
	offset: number;
	nextOffset: (number | null);
};

export type ClipperRenderReadyEvent = {
	eventId: string;
	type: "clipper.render.ready";
	timestamp: string;
	projectId: string;
	operationId: (string | null);
	revision: number;
	status: "ready";
	cutId: (string | null);
	mediaId: string;
};

export type ClipperResolvePostResult = {
	mediaId: string;
	duration: (number | null);
};

export type ClipperSaveRuleResult = {
	ruleId: string;
	name: (string | null);
	channelIds: Array<string>;
	thresholdSeconds: number;
	comparison: "over" | "at_least";
	perRunCredits: number;
	monthlyCredits: number;
	mode: "clips" | "transcript" | "both";
	status: "paused" | "active";
	version: number;
	reviewPath: string;
};

export type ClipperSearchMomentsResult = {
	moments: Array<{
		projectId: string;
		cutId: string;
		revision: number;
		sourceDate: string;
		approvedAt: string;
		expiresAt: string;
		speaker: number;
		start: number;
		end: number;
		text: string;
	}>;
	searchLimit: 96;
	reviewRequired: true;
};

export type ClipperSubscribeWebhookResult = {
	subscriptionId: string;
	origin: string;
	events: Array<"clipper.project.ready" | "clipper.render.ready" | "clipper.job.failed" | "clipper.job.skipped" | "clipper.job.canceled">;
	status: "pending" | "enabled" | "paused" | "removed";
	createdAt: string;
	updatedAt: string;
};

export type CreateBroadcast = {
	message?: string;
	scheduledFor?: string;
	media?: Array<{
		item: ({
			id: string;
			source: "POSTTU";
		} | {
			id: string;
			source: "ONLYFANS" | "FANSLY";
			sourceChannelId: string;
		} | {
			id: string;
			source: "FANVUE";
			sourceChannelId: string;
		});
		order?: number;
	}>;
	campaignName?: string;
	campaignDescription?: string;
	campaignId?: string;
	channelFilters: Array<({
		platform: "ONLYFANS";
		channelId: string;
		list: Array<string>;
		excludeList?: Array<string>;
	} | {
		platform: "FANVUE";
		channelId: string;
		list?: Array<string>;
		excludeList?: Array<string>;
	} | {
		platform: "FANSLY";
		channelId: string;
		list?: Array<string>;
		excludeList?: Array<string>;
		excludeUsers?: Array<string>;
		fansly?: {
			includeSubscribers?: {
				autoRenewOn: boolean;
				autoRenewOff: boolean;
				tiers?: ("all" | Array<string>);
			};
			includeFollowers?: boolean;
			includeExpiredSubscribers?: boolean;
			excludeCreators?: boolean;
			excludeOfflineUsers?: boolean;
			media?: Array<{
				items: Array<({
					id: string;
					source: "POSTTU";
				} | {
					id: string;
					source: "ONLYFANS" | "FANSLY";
					sourceChannelId: string;
				} | {
					id: string;
					source: "FANVUE";
					sourceChannelId: string;
				})>;
				order: number;
				permissions?: (Array<{
					price?: number;
					following?: boolean;
					subscribed?: boolean;
					subscription?: {
						id: string;
						name?: string;
						before?: number;
						after?: number;
					};
					list?: {
						id: string;
						label?: string;
					};
					validAfter?: number | null;
					validBefore?: number | null;
				}> | Array<{
					id?: string;
					flags: number;
					verificationFlags?: number | null;
					metadata?: string | null;
					validAfter?: number | null;
					validBefore?: number | null;
					price?: number;
					type?: number;
					accountId?: string;
					accountMediaId?: string;
					verificationMetadata?: string | null;
				}>);
			}>;
		};
	} | {
		platform: "BLUESKY" | "MASTODON" | "TWITTER";
		channelId: string;
		conversationIds?: Array<string>;
		excludeConversationIds?: Array<string>;
		selectAll?: boolean;
	})>;
	price?: number;
	mediaPreviewIds?: Array<string>;
	onlyfans?: {
		onlineOnly: boolean;
	};
	fanvue?: {
		includedSmartListIds?: Array<"subscribers" | "auto_renewing" | "non_renewing" | "followers" | "free_trial_subscribers" | "expired_subscribers" | "spent_more_than_50" | "muted" | "creators">;
		excludedSmartListIds?: Array<"subscribers" | "auto_renewing" | "non_renewing" | "followers" | "free_trial_subscribers" | "expired_subscribers" | "spent_more_than_50" | "muted" | "creators">;
	};
	fansly?: {
		lockedText: Array<{
			text: string;
			permissions: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				tipped?: number;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
	};
	batchSize?: number;
	delayBetweenBatchesMs?: number;
	excludeMessagedWithinHours?: number;
};

export type CreateComment = {
	media?: Array<{
		item: {
			id: string;
			source?: "ONLYFANS" | "FANSLY" | "FANVUE" | "POSTTU";
			previewId?: string | null;
			coverId?: string | null;
			sourceChannelId?: string;
			isPreview?: boolean | null;
			isCover?: boolean | null;
		};
		order?: number;
	}>;
	message?: string;
	fansly?: {
		lockedText?: Array<{
			id?: string;
			text: string;
			permissions: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				tipped?: number;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
		media?: Array<{
			bundleId?: string;
			items: Array<{
				id: string;
				source: "POSTTU" | "FANSLY" | "ONLYFANS" | "FANVUE";
				previewId?: string | null;
				coverId?: string | null;
				sourceChannelId?: string | null;
				isPreview?: boolean | null;
				isCover?: boolean | null;
			}>;
			order?: number;
			permissions?: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				subscription?: {
					id: string;
					name?: string;
					before?: number;
					after?: number;
				};
				list?: {
					id: string;
					label?: string;
				};
				validAfter?: number | null;
				validBefore?: number | null;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
	};
	onlyfans?: {
		price?: number;
		lockedText?: boolean;
	};
	mastodon?: {
		sensitive?: boolean;
		spoiler_text?: string;
		visibility?: "public" | "unlisted" | "private" | "direct";
	};
};

export type CreateKeywordInput = {
	name: string;
	query: string;
	negativeKeywords?: Array<string>;
	platforms: Array<"TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK">;
	color?: string;
	isActive?: boolean;
};

export type CreateMessage = {
	fansly?: {
		lockedText?: Array<{
			id?: string;
			text: string;
			permissions: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				tipped?: number;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
		media?: Array<{
			bundleId?: string;
			items: Array<{
				id: string;
				source: "POSTTU" | "FANSLY" | "ONLYFANS" | "FANVUE";
				previewId?: string | null;
				coverId?: string | null;
				sourceChannelId?: string | null;
				isPreview?: boolean | null;
				isCover?: boolean | null;
			}>;
			order?: number;
			permissions?: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				subscription?: {
					id: string;
					name?: string;
					before?: number;
					after?: number;
				};
				list?: {
					id: string;
					label?: string;
				};
				validAfter?: number | null;
				validBefore?: number | null;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
	};
	onlyfans?: {
		lockedText?: boolean;
	};
	price?: number;
	message?: string;
	media?: Array<{
		item: {
			id: string;
			source?: "ONLYFANS" | "FANSLY" | "FANVUE" | "POSTTU";
			previewId?: string | null;
			coverId?: string | null;
			sourceChannelId?: string;
			isPreview?: boolean | null;
			isCover?: boolean | null;
		};
		order?: number;
	}>;
	mediaPreviewIds?: Array<string>;
	scheduledFor?: (string | string);
	replyTo?: string;
	meta?: {
		messagingType?: "RESPONSE" | "UPDATE" | "TAGGED_MESSAGE" | "PRIVATE_REPLY";
		messageTag?: "HUMAN_AGENT" | "CONFIRMED_EVENT_UPDATE" | "ACCOUNT_UPDATE" | "POST_PURCHASE_UPDATE";
		commentId?: string;
		comment_id?: string;
		postId?: string;
		post_id?: string;
	};
};

export type CreateTag = {
	name: string;
	color: string;
};

export type CreateWorkflow = {
	name: string;
	description?: string;
};

export type DeleteItem = {
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	channelId?: string | null;
	inboxItemId?: string;
	externalCommentId?: string;
	externalPostId?: string;
	type?: "MESSAGE" | "COMMENT" | "MENTION" | "REVIEW" | "KEYWORD";
	deleteFromPlatform?: boolean;
};

export type FacebookAnalytic = {
	name: string;
	period: string;
	values: Array<{
		value?: unknown;
		end_time?: string;
	}>;
	title?: string;
	description?: string;
	id?: string;
};

export type FacebookAnalyticsInput = {
	channelId: string;
	id: string;
	metrics?: Array<string>;
	since?: string;
	until?: string;
	period?: string;
	breakdown?: string;
	datePreset?: string;
	showDescriptionFromApiDoc?: boolean;
};

export type FacebookAnalyticsListResponse = Array<FacebookAnalytic> | null;

export type FacebookCommentActionInput = {
	channelId: string;
	externalCommentId: string;
};

export type FacebookConversation = {
	id: string;
	updated_time?: string;
	snippet?: string;
	unread_count?: number;
	participants?: {
		data: Array<{
			name: string;
			email: string;
			id: string;
		}>;
		paging?: {
			cursors?: {
				before?: string;
				after?: string;
			};
			next?: string;
			previous?: string;
		};
		summary?: unknown;
	};
	messages?: {
		data: Array<{
			id: string;
			created_time?: string;
			from?: {
				id: string;
				name?: string;
			};
			to?: {
				data: Array<{
					name: string;
					email: string;
					id: string;
				}>;
				paging?: {
					cursors?: {
						before?: string;
						after?: string;
					};
					next?: string;
					previous?: string;
				};
				summary?: unknown;
			};
			message?: string;
		}>;
		paging?: {
			cursors?: {
				before?: string;
				after?: string;
			};
			next?: string;
			previous?: string;
		};
		summary?: unknown;
	};
	[key: string]: unknown;
};

export type FacebookConversationFindInput = {
	channelId: string;
	userId: string;
};

export type FacebookConversationLookupInput = {
	channelId: string;
	conversationId: string;
	fields?: Array<string>;
};

export type FacebookConversationsOwnedInput = {
	channelId: string;
	ownedOnly?: boolean;
};

export type FacebookCreateCommentInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
};

export type FacebookDeletePostsInput = {
	channelId: string;
	postIds: Array<string>;
};

export type FacebookGetMeInput = {
	channelId: string;
	userId?: string;
	fields?: Array<string>;
};

export type FacebookGetPostInput = {
	channelId: string;
	postId: string;
};

export type FacebookListConversationsInput = {
	channelId: string;
	fields?: Array<"id" | "updated_time" | "is_owner" | "messages" | "participants">;
	limit?: number;
};

export type FacebookListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type FacebookMessageDetails = {
	id: string;
	created_time?: string;
	from?: {
		id: string;
		name?: string;
	};
	to?: {
		data: Array<{
			id: string;
			name?: string;
			email?: string;
		}>;
	};
	message?: string;
	attachments?: {
		data: Array<{
			id: string;
			mime_type?: string;
			name?: string;
			size?: number;
			file_url?: string;
			image_data?: {
				width: number;
				height: number;
				url?: string;
			};
			video_data?: {
				width?: number;
				height?: number;
				url?: string;
			};
			[key: string]: unknown;
		}>;
	};
	[key: string]: unknown;
};

export type FacebookMessageLookupInput = {
	channelId: string;
	messageId: string;
	fields?: Array<string>;
};

export type FacebookMessageSummary = {
	id: string;
	created_time: string;
};

export type FacebookMessagesInput = {
	channelId: string;
	chatId: string;
};

export type FacebookMessagesResponse = {
	messages: {
		data: Array<FacebookMessageSummary>;
	};
	id: string;
} | null;

export type FacebookMessengerConversation = {
	id: string;
	updated_time?: string;
	is_owner?: boolean;
} | null;

export type FacebookPageOverview = {
	about?: string;
	birthday?: string;
	category?: string;
	emails?: Array<string>;
	engagement?: {
		count: number;
		socialSentence: string;
	};
	fanCount?: number;
	followersCount?: number;
	id: string;
	instagramBusinessAccount?: {
		id: string;
	};
	isPublished?: boolean;
	link?: string;
	location?: {
		street?: string;
		zip?: string;
		city?: string;
		country?: string;
		[key: string]: unknown;
	};
	name?: string;
	picture?: string;
	[key: string]: unknown;
} | null;

export type FacebookPagePicture = {
	height: number;
	is_silhouette: boolean;
	url: string;
	width: number;
} | null;

export type FacebookPageScopedInput = {
	channelId: string;
	pageId?: string;
	fields?: Array<string>;
};

export type FacebookPost = {
	id: string;
	created_time?: string;
	message?: string;
	story?: string;
	[key: string]: unknown;
} | null;

export type FacebookPostAnalyticsVideoResponse = {
	success: boolean;
	data: FacebookAnalyticsListResponse;
};

export type FacebookPostCommentCreateResponse = {
	success: boolean;
	data: {
		id: string;
	} | null;
};

export type FacebookPostCommentDeleteResponse = {
	success: boolean;
	data: (FacebookSuccessResponse & Record<string, unknown> | null);
};

export type FacebookPostCommentHideResponse = {
	success: boolean;
	data: (FacebookSuccessResponse & Record<string, unknown> | null);
};

export type FacebookPostDeleteResponse = {
	success: boolean;
	data: Array<FacebookSuccessResponse> | null;
};

export type FacebookPostGetResponse = {
	success: boolean;
	data: FacebookPost;
};

export type FacebookPostListResponse = {
	success: boolean;
	data: FacebookPostsListResponse;
};

export type FacebookPostOverview = {
	postId: string;
	blueReelsPlayCount?: number;
	commentsCount?: number;
	impressions?: number;
	impressionsFanPaidUnique?: number;
	likeCount?: number;
	likedBy?: Array<{
		id?: string;
		name?: string;
		profilePic?: string;
	}>;
	mediaUrls?: Array<{
		media: {
			image?: {
				height: number;
				src: string;
				width: number;
			};
			source?: string;
			[key: string]: unknown;
		};
		mediaType: string;
		type: string;
	}>;
	postImpressionsUnique?: number;
	postVideoAvgTimeWatched?: number;
	postVideoSocialActions?: {
		share?: number;
		comment?: number;
	};
	postVideoViewTime?: number;
	reactions?: {
		like?: number;
		love?: number;
		anger?: number;
		haha?: number;
		wow?: number;
		sorry?: number;
		total?: number;
	};
	[key: string]: unknown;
} | null;

export type FacebookPostOverviewInput = {
	channelId: string;
	postId: string;
	includeComments?: boolean;
	since?: string;
	until?: string;
	period?: string;
};

export type FacebookPostOverviewResponse = {
	success: boolean;
	data: FacebookPostOverview;
};

export type FacebookPostSummary = {
	id: string;
	platform: "facebook";
	text?: string;
	mediaUrls?: Array<string>;
	url?: string;
	createdAt?: string;
	stats?: {
		likes?: number;
		comments?: number;
	};
	raw?: unknown;
	[key: string]: unknown;
};

export type FacebookPostsListResponse = {
	posts: Array<FacebookPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	raw?: unknown;
} | null;

export type FacebookProfile = {
	id: string;
	name?: string;
	first_name?: string;
	last_name?: string;
	picture?: {
		data: {
			height: number;
			is_silhouette: boolean;
			url: string;
			width: number;
		};
	};
	[key: string]: unknown;
} | null;

export type FacebookSendImagesInput = {
	channelId: string;
	chatId: string;
	imageUrls: Array<string>;
	messagingType?: "RESPONSE" | "UPDATE" | "MESSAGE_TAG";
};

export type FacebookSendMediaInput = {
	channelId: string;
	chatId: string;
	type: "image" | "audio" | "video" | "file";
	url: string;
	isReusable?: boolean;
	messagingType?: "RESPONSE" | "UPDATE" | "MESSAGE_TAG";
};

export type FacebookSendMessageInput = {
	channelId: string;
	chatId: string;
	messageData: (CreateMessage & unknown);
};

export type FacebookSendMessageResponse = {
	recipient_id: string;
	message_id: string;
} | null;

export type FacebookSuccessResponse = {
	success: true;
};

export type FacebookUserAnalyticsResponse = {
	success: boolean;
	data: FacebookAnalyticsListResponse;
};

export type FacebookUserConversationFindResponse = {
	success: boolean;
	data: {
		data: FacebookMessengerConversation;
		success: boolean;
	} | null;
};

export type FacebookUserConversationGetResponse = {
	success: boolean;
	data: (FacebookConversation & Record<string, unknown> | null);
};

export type FacebookUserConversationListResponse = {
	success: boolean;
	data: {
		data: Array<FacebookConversation>;
		paging?: {
			cursors?: {
				before?: string;
				after?: string;
			};
			next?: string;
			previous?: string;
		};
		summary?: unknown;
	} | null;
};

export type FacebookUserConversationsOwnedResponse = {
	success: boolean;
	data: {
		data: Array<FacebookConversation>;
		paging?: {
			cursors?: {
				before?: string;
				after?: string;
			};
			next?: string;
			previous?: string;
		};
		summary?: unknown;
	} | null;
};

export type FacebookUserConversationsResponse = {
	success: boolean;
	data: {
		data: Array<FacebookConversation>;
		paging?: {
			cursors?: {
				before?: string;
				after?: string;
			};
			next?: string;
			previous?: string;
		};
		summary?: unknown;
	} | null;
};

export type FacebookUserGetMeResponse = {
	success: boolean;
	data: FacebookProfile;
};

export type FacebookUserMessageGetResponse = {
	success: boolean;
	data: {
		data: FacebookMessageDetails;
		success: boolean;
	} | null;
};

export type FacebookUserMessageSendImagesResponse = {
	success: boolean;
	data: FacebookSendMessageResponse;
};

export type FacebookUserMessageSendMediaResponse = {
	success: boolean;
	data: FacebookSendMessageResponse;
};

export type FacebookUserMessageSendResponse = {
	success: boolean;
	data: FacebookSendMessageResponse;
};

export type FacebookUserMessagesResponse = {
	success: boolean;
	data: FacebookMessagesResponse;
};

export type FacebookUserOverviewResponse = {
	success: boolean;
	data: FacebookPageOverview;
};

export type FacebookUserPictureResponse = {
	success: boolean;
	data: FacebookPagePicture;
};

export type FacebookVideoAnalyticsInput = {
	channelId: string;
	videoId: string;
	metrics: Array<string>;
	since?: string;
	until?: string;
	period?: "lifetime";
};

export type FanslyAccountDetail = {
	id: string;
	username: string;
	displayName: string | null;
	avatar: FanslyUser;
	banner: FanslyUser;
	about: string;
	location: string;
	flags: number;
	profileFlags: number;
	followCount: number;
	accountMediaLikes: number;
	postLikes: number;
	statusId: number;
	lastSeenAt: number;
	timelineStats?: {
		accountId: string;
		imageCount: number;
		videoCount: number;
		bundleCount: number;
		bundleImageCount: number;
		bundleVideoCount: number;
		fetchedAt: number;
	};
	followerCount?: number;
	following?: boolean;
	followsYou?: boolean;
	subscriberCount?: number;
	subscribed?: boolean;
	subscriber?: boolean;
	[key: string]: unknown;
} | null;

export type FanslyAccountListsApiInput = {
	channelId: string;
	itemId?: string;
};

export type FanslyAccountListsResponse = {
	success: boolean;
	data: Array<FanslyAccountListsResponsePayload> | null;
};

export type FanslyAccountListsResponsePayload = {
	id: string;
	accountId: string;
	pos?: unknown;
	type: number;
	label: string;
};

export type FanslyAccountMedia = {
	id: string;
	accountId: string;
	mediaId: string;
	previewId?: unknown;
	preview?: {
		id: string;
		type: number;
		status: number;
		accountId: string;
		mimetype: string;
		flags: number;
		filename: string;
		location: string;
		width: number;
		height: number;
		metadata: string;
		updatedAt: number;
		createdAt: number;
		variants: Array<{
			id: string;
			type: number;
			status: number;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		}>;
		variantHash: Record<string, unknown>;
		locations: Array<{
			locationId: string;
			location: string;
		}>;
	} | null;
	permissionFlags: number;
	price: number;
	createdAt: number;
	deletedAt?: unknown;
	deleted: boolean;
	permissions: {
		permissionFlags: Array<{
			id?: string;
			flags: number;
			verificationFlags?: number | null;
			metadata?: string | null;
			validAfter?: number | null;
			validBefore?: number | null;
			price?: number;
			type?: number;
		}>;
		accountPermissionFlags?: {
			flags: number;
			metadata?: string;
		} | null;
	};
	likeCount: number;
	whitelist: Array<{
		accountId: string;
		permissionFlags: number;
	}>;
	media: {
		id: string;
		type: number;
		status: number;
		accountId: string;
		mimetype: string;
		flags: number;
		filename: string;
		location: string;
		width: number;
		height: number;
		metadata: string;
		updatedAt: number;
		createdAt: number;
		variants: Array<{
			id: string;
			type: number;
			status: number;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		}>;
		variantHash: Record<string, unknown>;
		locations: Array<{
			locationId: string;
			location: string;
		}>;
	};
	purchased: boolean;
	whitelisted: boolean;
	accountPermissionFlags: number;
	access: boolean;
	bundleTags?: Array<unknown>;
	saleStats?: {
		sales: number;
		total: number;
		pending: number;
	} | null;
};

export type FanslyAccountMediaOrder = {
	orderId?: string;
	accountId?: string;
	accountMediaId?: string;
	accountMediaBundleId?: string;
	type?: number;
	createdAt?: number;
	[key: string]: unknown;
};

export type FanslyAckMessagesApiInput = {
	channelId: string;
	type?: (string | number);
	messageIds: Array<string>;
};

export type FanslyAckMessagesResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyAnalyticsApiInput = {
	channelId: string;
	type: "post" | "profile" | "income";
	id?: string;
	args: Record<string, unknown>;
};

export type FanslyAnalyticsBroadcastApiInput = {
	channelId: string;
	before?: (string | number);
	limit?: number;
	broadcastId?: string;
};

export type FanslyAnalyticsMediaOfferApiInput = {
	channelId: string;
	mediaOfferId: string;
	afterDate: number;
	beforeDate: number;
	period?: number;
};

export type FanslyAnalyticsResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyAnnounceTypingResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyApiBaseInput = {
	channelId: string;
};

export type FanslyBlockResponse = {
	success: boolean;
	data: FanslyAccountDetail;
};

export type FanslyBroadcastCancelApiInput = {
	channelId: string;
	broadcastId: string;
};

export type FanslyBroadcastCancelResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanslyBroadcastEditApiInput = {
	channelId: string;
	broadcastId: string;
	type?: number;
	attachments?: Array<{
		messageId?: string | null;
		pos?: number;
		contentId: string;
		contentType: number;
	}>;
	likes?: Array<unknown>;
	content?: string;
	scheduledFor?: number;
	inReplyTo?: string | null;
};

export type FanslyBroadcastEditResponse = {
	success: boolean;
	data: (FanslyBroadcastMessage & Record<string, unknown> | null);
};

export type FanslyBroadcastListResponse = {
	success: boolean;
	data: Array<FanslyBroadcastMessage> | null;
};

export type FanslyBroadcastMessage = {
	id: string;
	content: string;
	mediaIds: Array<string>;
	price: number;
	target: ("all" | "active" | "expired" | {
		listIds: Array<string>;
	});
	scheduledFor: number | null;
	status: "draft" | "sent" | "scheduled" | "canceled";
	createdAt: number;
};

export type FanslyBroadcastMessageStatItem = {
	id: string;
	groupId?: string;
	senderId?: string;
	content?: string;
	createdAt?: number;
	deletedAt?: number | null;
	totalTipAmount?: number;
	attachments?: Array<{
		contentId: string;
		contentType: number;
		pos?: number;
		messageId?: string | null;
	}>;
	stats?: {
		total?: number;
		delivered?: number;
		read?: number;
	};
	[key: string]: unknown;
};

export type FanslyBroadcastStatsResponse = {
	success: boolean;
	data: FanslyMessageBroadcastStats;
};

export type FanslyCancelScheduledPostApiInput = {
	channelId: string;
	postId: string;
};

export type FanslyCancelScheduledPostResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyChatMessagesResponse = {
	success: boolean;
	data: FanslyGetMessage;
};

export type FanslyCommentData = {
	media?: Array<{
		item: {
			id: string;
			source?: "ONLYFANS" | "FANSLY" | "FANVUE" | "POSTTU";
			previewId?: string | null;
			coverId?: string | null;
			sourceChannelId?: string;
			isPreview?: boolean | null;
			isCover?: boolean | null;
		};
		order?: number;
	}>;
	message?: string;
	fansly?: {
		lockedText?: Array<{
			id?: string;
			text: string;
			permissions: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				tipped?: number;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
		media?: Array<{
			bundleId?: string;
			items: Array<{
				id: string;
				source: "POSTTU" | "FANSLY" | "ONLYFANS" | "FANVUE";
				previewId?: string | null;
				coverId?: string | null;
				sourceChannelId?: string | null;
				isPreview?: boolean | null;
				isCover?: boolean | null;
			}>;
			order?: number;
			permissions?: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				subscription?: {
					id: string;
					name?: string;
					before?: number;
					after?: number;
				};
				list?: {
					id: string;
					label?: string;
				};
				validAfter?: number | null;
				validBefore?: number | null;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
	};
};

export type FanslyConversationsApiInput = {
	channelId: string;
	limit?: number;
	offset?: number;
	sortOrder?: number;
	subscriptionTierId?: string;
	listIds?: Array<string>;
	search?: string;
	"ngsw-bypass"?: boolean;
	flags?: number;
};

export type FanslyConversationsResponse = {
	success: boolean;
	data: FanslyGetMessagesResponse;
};

export type FanslyCreateCommentApiInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: FanslyCommentData;
	whitelist?: Array<{
		accountId: string;
		permissionFlags: number;
	}>;
};

export type FanslyCreateCommentResponse = {
	success: true;
	data: ((FanslyPost & {
		id: (string | number);
		[key: string]: unknown;
	}) | {
		id: (string | number);
		[key: string]: unknown;
	} | {
		postId: (string | number);
		[key: string]: unknown;
	});
};

export type FanslyCreateListApiInput = {
	channelId: string;
	name: string;
	description?: string;
};

export type FanslyCreateListResponse = {
	success: boolean;
	data: FanslyCreateListResult;
};

export type FanslyCreateListResult = {
	id: string;
	accountId: string;
	type: number;
	label: string;
} | null;

export type FanslyCreateNoteApiInput = {
	channelId: string;
	contentId: string;
	contentType: number;
	note: string;
	title: string;
};

export type FanslyCreateNoteResponse = {
	success: boolean;
	data: FanslyNote;
};

export type FanslyCreateReplyApiInput = {
	channelId: string;
	id?: string;
	content?: string;
	wallIds?: Array<string>;
	pinWallIds?: Array<string>;
	attachments?: Array<{
		contentId: string;
		contentType: number;
		pos: number;
	}>;
	scheduledFor?: number;
	expiresAt?: number;
	fypFlags?: number;
	inReplyTo: string;
	quotedPostId?: string | null;
	pinned?: number;
	replyPermissions?: (Array<{
		following?: boolean;
		subscribed?: boolean;
		tipped?: number;
		followedByMe?: boolean;
		mediaPurchases?: number;
	}> | Array<{
		id?: string;
		flags: number;
		verificationFlags?: number | null;
		metadata?: string | null;
		validAfter?: number | null;
		validBefore?: number | null;
		price?: number;
		type?: number;
		accountId?: string;
		accountMediaId?: string;
		verificationMetadata?: string | null;
	}>);
	postReplyPermissionFlags?: (Array<{
		following?: boolean;
		subscribed?: boolean;
		tipped?: number;
		followedByMe?: boolean;
		mediaPurchases?: number;
	}> | Array<{
		id?: string;
		flags: number;
		verificationFlags?: number | null;
		metadata?: string | null;
		validAfter?: number | null;
		validBefore?: number | null;
		price?: number;
		type?: number;
		accountId?: string;
		accountMediaId?: string;
		verificationMetadata?: string | null;
	}>);
	price?: 0;
};

export type FanslyCreateReplyResponse = {
	success: true;
	data: ((FanslyPost & {
		id: (string | number);
		[key: string]: unknown;
	}) | {
		id: (string | number);
		[key: string]: unknown;
	} | {
		postId: (string | number);
		[key: string]: unknown;
	});
};

export type FanslyCreateTipGoalApiInput = {
	channelId: string;
	label: string;
	goalAmount: number;
	description?: string;
	hideAmounts?: boolean;
	currentAmount?: number;
	status?: number;
};

export type FanslyCreateTipGoalResponse = {
	success: boolean;
	data: (FanslyGetTipGoalsResponse & Record<string, unknown> | null);
};

export type FanslyCreateWallApiInput = {
	channelId: string;
	name: string;
	description?: string;
	defaultWall?: boolean;
	mainWall?: boolean;
	private?: boolean;
	pos?: number;
};

export type FanslyCreatorMediaStats = {
	afterBucket: number;
	beforeBucket: number;
	mediaOfferId: string;
	source: number;
	media: Array<{
		mediaId: string;
		mediaType: number;
		totals: Record<string, unknown> | null;
		daily: Array<Record<string, unknown>>;
		hours: Array<Record<string, unknown>>;
		retention: Array<{
			percent: number;
			stillWatching: number;
		}>;
		retentionSampleSize: number;
		tags: Array<Record<string, unknown>>;
		[key: string]: unknown;
	}>;
	likes?: Array<Record<string, unknown>>;
	tagSeries?: Array<Record<string, unknown>>;
	aggregationData?: Record<string, unknown>;
	[key: string]: unknown;
} | null;

export type FanslyCreatorMediaStatsApiInput = {
	channelId: string;
	mediaOfferId: string;
	source?: number;
	after?: number;
	before?: number;
	overwriteAccountId?: string;
};

export type FanslyCreatorMediaStatsResponse = {
	success: boolean;
	data: FanslyCreatorMediaStats;
};

export type FanslyCreatorTopMediaStats = {
	afterBucket: number;
	beforeBucket: number;
	source: number;
	mediaType: number | null;
	offers: Array<{
		mediaOfferId: string;
		bestMediaId: string;
		likes: number;
		unlikes?: number;
		media: Array<Record<string, unknown>>;
		[key: string]: unknown;
	}>;
	aggregationData?: Record<string, unknown>;
	[key: string]: unknown;
} | null;

export type FanslyCreatorTopMediaStatsApiInput = {
	channelId: string;
	source?: number;
	mediaType?: number;
	after?: number;
	before?: number;
	orderBy?: "views" | "uniqueViewers" | "watchMs" | "completedViews";
	limit?: number;
	overwriteAccountId?: string;
};

export type FanslyCreatorTopMediaStatsResponse = {
	success: boolean;
	data: FanslyCreatorTopMediaStats;
};

export type FanslyDeleteCommentApiInput = {
	channelId: string;
	externalCommentId: string;
	externalPostId?: string;
};

export type FanslyDeleteCommentResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanslyDeleteMessageResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanslyDeleteNoteApiInput = {
	channelId: string;
	accountId: string;
	contentId: string;
	contentType: number;
	title: string;
	note: string;
	id: string;
};

export type FanslyDeleteNoteResponse = {
	success: boolean;
	data: FanslyNote;
};

export type FanslyDeletePostApiInput = {
	channelId: string;
	postId: string;
};

export type FanslyDeletePostResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanslyDeletedBroadcastStatsApiInput = {
	channelId: string;
	before?: (string | number);
	limit?: number;
	broadcastId?: string;
};

export type FanslyDeletedBroadcastStatsResponse = {
	success: boolean;
	data: FanslyMessageBroadcastStats;
};

export type FanslyEarningsStatsApiInput = {
	channelId: string;
	before?: (string | number);
	after?: (string | number);
};

export type FanslyEarningsStatsMonthlyResponse = {
	success: boolean;
	data: FanslyHistoryStats;
};

export type FanslyEarningsStatsResponse = {
	success: boolean;
	data: FanslyHistoryStats;
};

export type FanslyEarningsSummary = {
	totalGross: number;
	totalNet: number;
	pendingPayout: number;
	availableForPayout: number;
} | null;

export type FanslyEarningsSummaryApiInput = {
	channelId: string;
};

export type FanslyEarningsSummaryResponse = {
	success: boolean;
	data: FanslyEarningsSummary;
};

export type FanslyEarningsTransactionsResponse = {
	success: boolean;
	data: FanslyTransactionsList;
};

export type FanslyEditPostApiInput = {
	channelId: string;
	id: string;
	content?: string;
	wallIds?: Array<string>;
	pinWallIds?: Array<string>;
	attachments?: Array<{
		contentId: string;
		contentType: number;
		pos: number;
	}>;
	scheduledFor?: number;
	expiresAt?: number;
	fypFlags?: number;
	inReplyTo?: string | null;
	quotedPostId?: string | null;
	pinned?: number;
	replyPermissions?: (Array<{
		following?: boolean;
		subscribed?: boolean;
		tipped?: number;
		followedByMe?: boolean;
		mediaPurchases?: number;
	}> | Array<{
		id?: string;
		flags: number;
		verificationFlags?: number | null;
		metadata?: string | null;
		validAfter?: number | null;
		validBefore?: number | null;
		price?: number;
		type?: number;
		accountId?: string;
		accountMediaId?: string;
		verificationMetadata?: string | null;
	}>);
	postReplyPermissionFlags?: (Array<{
		following?: boolean;
		subscribed?: boolean;
		tipped?: number;
		followedByMe?: boolean;
		mediaPurchases?: number;
	}> | Array<{
		id?: string;
		flags: number;
		verificationFlags?: number | null;
		metadata?: string | null;
		validAfter?: number | null;
		validBefore?: number | null;
		price?: number;
		type?: number;
		accountId?: string;
		accountMediaId?: string;
		verificationMetadata?: string | null;
	}>);
	price?: 0;
};

export type FanslyEditPostResponse = {
	success: true;
	data: ((FanslyPost & {
		id: (string | number);
		[key: string]: unknown;
	}) | {
		id: (string | number);
		[key: string]: unknown;
	} | {
		postId: (string | number);
		[key: string]: unknown;
	});
};

export type FanslyFollowersApiInput = {
	channelId: string;
	before?: (string | number);
	after?: (string | number);
	limit?: number;
	offset?: number;
	lastSeenAfter?: string;
	search?: string;
};

export type FanslyFollowersResponse = {
	success: boolean;
	data: FanslyFollowersResponsePayload;
};

export type FanslyFollowersResponsePayload = {
	followers: Array<{
		id: string;
		followerId: string;
	}>;
	aggregationData: Array<FanslyUser>;
} | null;

export type FanslyGetMessage = {
	messages: Array<FanslyMessage>;
	accountMedia: Array<{
		id: string;
		accountId: string;
		mediaId: string;
		previewId?: unknown;
		preview?: {
			id: string;
			type: number;
			status: number;
			accountId: string;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			createdAt: number;
			variants: Array<{
				id: string;
				type: number;
				status: number;
				mimetype: string;
				flags: number;
				filename: string;
				location: string;
				width: number;
				height: number;
				metadata: string;
				updatedAt: number;
				locations: Array<{
					locationId: string;
					location: string;
				}>;
			}>;
			variantHash: Record<string, unknown>;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		} | null;
		permissionFlags: number;
		price: number;
		createdAt: number;
		deletedAt?: unknown;
		deleted: boolean;
		permissions: {
			permissionFlags: Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
			}>;
			accountPermissionFlags?: {
				flags: number;
				metadata?: string;
			} | null;
		};
		likeCount: number;
		whitelist: Array<{
			accountId: string;
			permissionFlags: number;
		}>;
		media: {
			id: string;
			type: number;
			status: number;
			accountId: string;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			createdAt: number;
			variants: Array<{
				id: string;
				type: number;
				status: number;
				mimetype: string;
				flags: number;
				filename: string;
				location: string;
				width: number;
				height: number;
				metadata: string;
				updatedAt: number;
				locations: Array<{
					locationId: string;
					location: string;
				}>;
			}>;
			variantHash: Record<string, unknown>;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		};
		purchased: boolean;
		whitelisted: boolean;
		accountPermissionFlags: number;
		access: boolean;
		bundleTags?: Array<unknown>;
		saleStats?: {
			sales: number;
			total: number;
			pending: number;
		} | null;
	}>;
	accountMediaBundles: Array<{
		id: string;
		accountId: string;
		previewId?: unknown;
		preview?: {
			id: string;
			type: number;
			status: number;
			accountId: string;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			createdAt: number;
			variants: Array<{
				id: string;
				type: number;
				status: number;
				mimetype: string;
				flags: number;
				filename: string;
				location: string;
				width: number;
				height: number;
				metadata: string;
				updatedAt: number;
				locations: Array<{
					locationId: string;
					location: string;
				}>;
			}>;
			variantHash: Record<string, unknown>;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		} | null;
		permissionFlags: number;
		price?: number;
		createdAt: number;
		deletedAt?: unknown;
		deleted: boolean;
		accountMediaIds: Array<string>;
		bundleContent: Array<{
			accountMediaId: string;
			pos: number;
		}>;
		permissions: {
			permissionFlags: Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
			}>;
			accountPermissionFlags?: {
				flags: number;
				metadata?: string;
			} | null;
		};
		likeCount?: number;
		whitelist: Array<{
			accountId: string;
			permissionFlags: number;
		}>;
		tags?: Array<unknown>;
		purchased: boolean;
		whitelisted: boolean;
		accountPermissionFlags: number;
		access: boolean;
		saleStats?: {
			sales: number;
			total: number;
			pending: number;
		} | null;
	}>;
	tips: Array<unknown>;
	tipGoals: Array<unknown>;
	accountMediaOrders: Array<unknown>;
	stories: Array<{
		id: string;
		authorId: string;
		title: string;
		description: string;
		content: string;
		createdAt: number;
		updatedAt: number;
		permissions: {
			permissionFlags: Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
			}>;
			accountPermissionFlags?: {
				flags: number;
				metadata?: string;
			} | null;
		};
		purchased: boolean;
		whitelisted: boolean;
		accountPermissionFlags: number;
		access: boolean;
	}>;
	storyOrders: Array<unknown>;
} | null;

export type FanslyGetMessagesResponse = {
	data: Array<{
		account_id: string;
		groupId: string;
		partnerAccountId: string;
		partnerUsername: string;
		flags: number;
		unreadCount: number;
		subscriptionTierId?: unknown;
		lastMessageId: string;
		lastUnreadMessageId: string;
	}>;
	aggregationData: {
		accounts: Array<{
			id: string;
			username: string;
			displayName?: unknown;
			avatar?: {
				id: string;
				type: number;
				status: number;
				accountId: string;
				mimetype: string;
				flags: number;
				filename: string;
				location: string;
				width: number;
				height: number;
				metadata: string;
				updatedAt: number;
				createdAt: number;
				variants: Array<{
					id: string;
					type: number;
					status: number;
					mimetype: string;
					flags: number;
					filename: string;
					location: string;
					width: number;
					height: number;
					metadata: string;
					updatedAt: number;
					locations: Array<{
						locationId: string;
						location: string;
					}>;
				}>;
				variantHash: Record<string, unknown>;
				locations: Array<{
					locationId: string;
					location: string;
				}>;
			} | null;
			flags: number;
			version: number;
			followCount: number;
			followsYou?: boolean;
			subscriberCount: number;
			permissions?: unknown;
			statusId: number;
			lastSeenAt: number;
			accountMediaLikes: number;
			streaming?: unknown;
			postLikes: number;
			profileAccessFlags: number;
			profileFlags: number;
			profileAccess: boolean;
		}>;
		groups: Array<{
			id: string;
			type: number;
			groupFlags: number;
			groupFlagsMetadata: string;
			lastMessage: {
				id: string;
				type: number;
				dataVersion: number;
				content: string;
				groupId: string;
				senderId: string;
				correlationId: string;
				inReplyTo?: unknown;
				inReplyToRoot?: unknown;
				createdAt: number;
				attachments: Array<unknown>;
				embeds: Array<unknown>;
				interactions: Array<{
					userId: string;
					readAt: number;
					deliveredAt: number;
				}>;
				likes: Array<unknown>;
			};
			createdBy: string;
			userSettings?: unknown;
			users: Array<{
				groupId: string;
				userId: string;
				type: number;
				permissionFlags: number;
				userSettings: {
					customName: string;
					hidden: number;
				};
			}>;
			permissionFlags: Array<unknown>;
			recipients: Array<unknown>;
			hasDmPermissionFlags: boolean;
			dmPermissionFlags: Array<{
				id: number;
				accountId: string;
				type: number;
				flags: number;
				metadata: string;
				verificationFlags: number;
				verificationMetadata: string;
			}>;
			accountDmPermissionFlags: {
				flags: number;
				metadata?: string;
			};
		}>;
	};
} | null;

export type FanslyGetPostPayload = {
	posts: Array<{
		id: string;
		[key: string]: unknown;
	}>;
	[key: string]: unknown;
} | null;

export type FanslyGetTeirsResponse = {
	id: string;
	accountId: string;
	name: string;
	color: string;
	price: number;
	benefits: Array<string>;
	maxSubscribers: number | null;
	subscriberCount: number;
};

export type FanslyGetTipGoalsResponse = {
	id: string;
	accountId: string;
	goalAmount: number;
	hideAmounts: number;
	label: string;
	description: string;
	createdAt: number;
	deletedAt: number | null;
	currentAmount: number;
	currentPercentage: number;
};

export type FanslyGetWallsResponse = {
	id: string;
	name: string;
	description: string;
	metadata?: unknown;
	defaultWall: boolean;
	mainWall: boolean;
	private: number;
	pos: number;
};

export type FanslyGroupApiInput = {
	channelId: string;
	groupId: string;
};

export type FanslyHistoryStats = {
	total: number;
	data: Array<FanslyStatPoint>;
} | null;

export type FanslyHomeTimelineApiInput = {
	channelId: string;
	mode?: number;
	before?: string;
	after?: string;
};

export type FanslyHomeTimelineResponse = {
	success: boolean;
	data: FanslyGetPostPayload;
};

export type FanslyLikeMessageResponse = {
	success: boolean;
	data: FanslyMessageLike;
};

export type FanslyLikePostResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyListPostsApiInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type FanslyListPostsResponse = {
	success: true;
	data: FanslyPostsListResponse;
};

export type FanslyListTimelineApiInput = {
	channelId: string;
	listId: string;
	before?: string;
	after?: string;
};

export type FanslyListTimelineResponse = {
	success: boolean;
	data: FanslyGetPostPayload;
};

export type FanslyMeResponse = {
	success: true;
	data: {
		account: {
			id: string;
			[key: string]: unknown;
		};
		[key: string]: unknown;
	};
};

export type FanslyMediaAccountGetApiInput = {
	channelId: string;
	ids: Array<string>;
};

export type FanslyMediaAccountGetResponse = {
	success: boolean;
	data: Array<FanslyAccountMedia> | null;
};

export type FanslyMediaBundlesGetApiInput = {
	channelId: string;
	ids: Array<string>;
};

export type FanslyMediaBundlesGetResponse = {
	success: boolean;
	data: Array<AccountMediaBundle> | null;
};

export type FanslyMediaDeleteApiInput = {
	channelId: string;
	mediaId: string;
};

export type FanslyMediaDeleteResponse = {
	success: boolean;
	data: (FanslyAccountMedia & Record<string, unknown> | null);
};

export type FanslyMediaGetApiInput = {
	channelId: string;
	ids: Array<string>;
};

export type FanslyMediaGetResponse = {
	success: boolean;
	data: Array<FanslyAccountMedia> | null;
};

export type FanslyMediaOfferLocationItem = {
	id: string;
	accountId?: string;
	locationId?: string;
	locationType?: number;
	mediaId?: string;
	mediaType?: number;
	mediaOfferId?: string;
	mediaOfferType?: number;
	mediaOfferBundleId?: string | null;
	previewId?: string | null;
	correlationId?: string;
	createdAt?: number;
	[key: string]: unknown;
};

export type FanslyMediaOfferStatsNewResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyMediaOfferStatsResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyMediaOffersByLocation = {
	data: Array<FanslyMediaOfferLocationItem>;
	aggregationData?: {
		accountMedia?: Array<FanslyAccountMedia>;
		accountMediaBundles?: Array<AccountMediaBundle>;
		accounts?: Array<FanslyAccountDetail>;
		[key: string]: unknown;
	};
} | null;

export type FanslyMediaOffersByLocationApiInput = {
	channelId: string;
	locationId: string;
	locationType?: number;
	accountId?: string;
	mediaType?: string;
	before?: (string | number);
	after?: (string | number);
	limit?: number;
	offset?: number;
};

export type FanslyMediaOffersByLocationResponse = {
	success: boolean;
	data: FanslyMediaOffersByLocation;
};

export type FanslyMediaPermissionsUpdateResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyMediaPurchaseHistory = {
	accountMediaOrderHistory: Array<FanslyAccountMediaOrder>;
	aggregationData: {
		accounts: Array<FanslyAccountDetail>;
	};
} | null;

export type FanslyMediaPurchaseHistoryApiInput = {
	channelId: string;
	accountMediaId?: string;
	accountMediaBundleId?: string;
	before?: string;
	limit?: number;
	accountQuery?: string;
	accountIds?: (string | Array<string>);
};

export type FanslyMediaPurchaseHistoryResponse = {
	success: boolean;
	data: FanslyMediaPurchaseHistory;
};

export type FanslyMessage = {
	id: string;
	accountId: string;
	createdAt: number;
	inReplyToMessage?: FanslyMessage;
	likes: Array<{
		id: string;
		messageId: string;
		userId: string;
		type: number;
	}>;
	type: number;
	dataVersion: number;
	content: string;
	groupId: string;
	senderId: string;
	correlationId: string;
	inReplyTo?: string;
	inReplyToRoot?: string;
	attachments: Array<{
		contentId: string;
		contentType: number;
		messageId?: string | null;
		pos: number;
	}>;
	embeds: Array<unknown>;
	interactions: Array<{
		userId: string;
		readAt: number;
		deliveredAt: number;
	}>;
	totalTipAmount: number;
};

export type FanslyMessageBatchApiInput = {
	channelId: string;
	messageIds: Array<string>;
};

export type FanslyMessageBatchResponse = {
	success: true;
	data: {
		messages: Array<unknown>;
		[key: string]: unknown;
	};
};

export type FanslyMessageBroadcastStats = {
	messages: Array<FanslyBroadcastMessageStatItem>;
	accountMedia?: Array<unknown>;
	accountMediaBundles?: Array<unknown>;
	tipGoals?: Array<unknown>;
	tips?: Array<unknown>;
	aggregationData?: {
		accountMedia?: Array<unknown>;
		accountMediaBundles?: Array<unknown>;
		[key: string]: unknown;
	};
} | null;

export type FanslyMessageData = {
	message?: string;
	media?: Array<{
		item: {
			id: string;
			source?: "ONLYFANS" | "FANSLY" | "FANVUE" | "POSTTU";
			previewId?: string | null;
			coverId?: string | null;
			sourceChannelId?: string;
			isPreview?: boolean | null;
			isCover?: boolean | null;
		};
		order?: number;
	}>;
	scheduledFor?: (string | string);
	replyTo?: string;
	fansly?: {
		lockedText?: Array<{
			id?: string;
			text: string;
			permissions: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				tipped?: number;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
		media?: Array<{
			bundleId?: string;
			items: Array<{
				id: string;
				source: "POSTTU" | "FANSLY" | "ONLYFANS" | "FANVUE";
				previewId?: string | null;
				coverId?: string | null;
				sourceChannelId?: string | null;
				isPreview?: boolean | null;
				isCover?: boolean | null;
			}>;
			order?: number;
			permissions?: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				subscription?: {
					id: string;
					name?: string;
					before?: number;
					after?: number;
				};
				list?: {
					id: string;
					label?: string;
				};
				validAfter?: number | null;
				validBefore?: number | null;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
	};
	price?: 0;
};

export type FanslyMessageDeleteApiInput = {
	channelId: string;
	messageId: string;
};

export type FanslyMessageInteraction = {
	attachments: Array<unknown>;
	deletedAt: number | null;
	deliveredAt: number;
	groupId: string;
	messageId: string;
	readAt: number | null;
	userId: string;
	validMessage: boolean;
};

export type FanslyMessageLike = {
	id: string;
	messageId: string;
	userId: string;
	type: number;
} | null;

export type FanslyMessageLikeApiInput = {
	channelId: string;
	messageId: string;
	type?: number;
};

export type FanslyMessagesUnreadApiInput = {
	channelId: string;
	limit?: number;
	before?: string;
	after?: string;
	groupId?: string;
	"ngsw-bypass"?: boolean;
};

export type FanslyMuteResponse = {
	success: boolean;
	data: FanslyAccountDetail;
};

export type FanslyMySubscriptionsResponse = {
	success: boolean;
	data: FanslySubscriptionsList;
};

export type FanslyNote = {
	id: string;
	contentId: string;
	note: string;
	title?: string;
	[key: string]: unknown;
} | null;

export type FanslyPost = {
	id: string;
	accountId: string;
	content: string;
	fypFlags: number;
	inReplyTo: string | null;
	inReplyToRoot: string | null;
	replyPermissionFlags: null;
	createdAt: number;
	expiresAt: number | null;
	attachments: Array<{
		contentId: string;
		contentType: number;
		pos: number;
		postId: string;
	}>;
	likeCount: number;
	mediaLikeCount: number;
	totalTipAmount: number;
	attachmentTipAmount: number;
	replyCount?: number;
	tipAmount?: number;
	[key: string]: unknown;
};

export type FanslyPostIdApiInput = {
	channelId: string;
	postId: string;
};

export type FanslyPostSummary = {
	id: string;
	platform: "fansly";
	text?: string;
	mediaUrls: Array<unknown>;
	url: string;
	createdAt: number;
	raw?: unknown;
	[key: string]: unknown;
};

export type FanslyPostsListResponse = {
	posts: Array<FanslyPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	raw: {
		posts: Array<unknown>;
		[key: string]: unknown;
	};
};

export type FanslyReportApiInput = {
	channelId: string;
	userId: string;
	message: string;
	reason: string;
	postId?: string;
};

export type FanslyReportResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslySchedulePostApiInput = {
	channelId: string;
	id?: string;
	content?: string;
	wallIds?: Array<string>;
	pinWallIds?: Array<string>;
	attachments?: Array<{
		contentId: string;
		contentType: number;
		pos: number;
	}>;
	scheduledFor?: number;
	expiresAt?: number;
	fypFlags?: number;
	inReplyTo?: string | null;
	quotedPostId?: string | null;
	pinned?: number;
	replyPermissions?: (Array<{
		following?: boolean;
		subscribed?: boolean;
		tipped?: number;
		followedByMe?: boolean;
		mediaPurchases?: number;
	}> | Array<{
		id?: string;
		flags: number;
		verificationFlags?: number | null;
		metadata?: string | null;
		validAfter?: number | null;
		validBefore?: number | null;
		price?: number;
		type?: number;
		accountId?: string;
		accountMediaId?: string;
		verificationMetadata?: string | null;
	}>);
	postReplyPermissionFlags?: (Array<{
		following?: boolean;
		subscribed?: boolean;
		tipped?: number;
		followedByMe?: boolean;
		mediaPurchases?: number;
	}> | Array<{
		id?: string;
		flags: number;
		verificationFlags?: number | null;
		metadata?: string | null;
		validAfter?: number | null;
		validBefore?: number | null;
		price?: number;
		type?: number;
		accountId?: string;
		accountMediaId?: string;
		verificationMetadata?: string | null;
	}>);
	price?: 0;
};

export type FanslySchedulePostResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyScheduledPostsResponse = {
	success: boolean;
	data: {
		scheduledPosts: Array<{
			postId: string;
			scheduledFor: number;
			postTemplate: string;
			[key: string]: unknown;
		}>;
		[key: string]: unknown;
	} | null;
};

export type FanslySearchUsersAccountApiInput = {
	channelId: string;
	query?: string;
	q?: string;
};

export type FanslySearchUsersAccountResponse = {
	success: boolean;
	data: Array<FanslyUser> | null;
};

export type FanslySearchUsersApiInput = {
	channelId: string;
	query?: string;
	q?: string;
	type?: "usernames" | "ids";
};

export type FanslySearchUsersResponse = {
	success: boolean;
	data: Array<FanslyUser> | null;
};

export type FanslySendMessageApiInput = {
	channelId: string;
	chatId: string;
	platform?: "FANSLY";
	messageData: FanslyMessageData;
	whitelist?: Array<{
		accountId: string;
		permissionFlags: number;
	}>;
};

export type FanslySendMessageResponse = {
	success: true;
	data: ((FanslyMessage & {
		id: (string | number);
		[key: string]: unknown;
	}) | {
		id: (string | number);
		[key: string]: unknown;
	} | {
		response: {
			id: (string | number);
			[key: string]: unknown;
		};
		[key: string]: unknown;
	});
};

export type FanslyStatPoint = {
	date: string;
	amount: number;
};

export type FanslySubscriber = {
	id: string;
	username: string;
	displayName: string;
	avatar?: {
		id: string;
		type: number;
		status: number;
		accountId: string;
		mimetype: string;
		flags: number;
		filename: string;
		location: string;
		width: number;
		height: number;
		metadata: string;
		updatedAt: number;
		createdAt: number;
		variants: Array<{
			id: string;
			type: number;
			status: number;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		}>;
		variantHash: Record<string, unknown>;
		locations: Array<{
			locationId: string;
			location: string;
		}>;
	} | null;
	subscriptionTierId: string;
	subscriptionTierName: string;
	subscribedAt: number;
	expiresAt: number;
	autoRenew: boolean;
	totalSpent: number;
	notes?: string;
	listIds?: Array<string>;
};

export type FanslySubscriberDetailsApiInput = {
	channelId: string;
	subscriberId: string;
};

export type FanslySubscriberDetailsResponse = {
	success: boolean;
	data: (FanslySubscriber & Record<string, unknown> | null);
};

export type FanslySubscriberUpdateApiInput = {
	channelId: string;
	subscriberId: string;
	notes?: string;
};

export type FanslySubscriberUpdateResponse = {
	success: boolean;
	data: (FanslySubscriber & Record<string, unknown> | null);
};

export type FanslySubscribersList = {
	total: number;
	data: Array<FanslySubscriber>;
} | null;

export type FanslySubscribersListApiInput = {
	channelId: string;
	limit?: number;
	offset?: number;
	query?: string;
	tierId?: string;
	listIds?: Array<string>;
};

export type FanslySubscribersResponse = {
	success: boolean;
	data: FanslySubscribersList;
};

export type FanslySubscription = {
	id: string;
	accountId: string;
	username: string;
	displayName: string;
	avatar: {
		id: string;
		location: string;
	} | null;
	subscriptionTierId: string;
	planId: string;
	startedAt: number;
	endsAt: number;
	autoRenew: boolean;
	price: number;
};

export type FanslySubscriptionTier = {
	id: string;
	accountId: string;
	name: string;
	color: string;
	price: number;
	benefits: Array<string>;
	maxSubscribers: number | null;
	subscriberCount: number;
} | null;

export type FanslySubscriptionsList = {
	total: number;
	data: Array<FanslySubscription>;
} | null;

export type FanslySubscriptionsMyApiInput = {
	channelId: string;
	limit?: number;
	offset?: number;
};

export type FanslyTierCreateApiInput = {
	channelId: string;
	name: string;
	price: number;
	color?: string;
	benefits?: Array<string>;
	maxSubscribers?: number | null;
};

export type FanslyTierCreateResponse = {
	success: boolean;
	data: FanslySubscriptionTier;
};

export type FanslyTierDeleteApiInput = {
	channelId: string;
	subscriptionTierId: string;
};

export type FanslyTierDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanslyTierEditApiInput = {
	channelId: string;
	tierId: string;
	name?: string;
	price?: number;
	color?: string;
	benefits?: Array<string>;
	maxSubscribers?: number | null;
};

export type FanslyTierEditResponse = {
	success: boolean;
	data: FanslySubscriptionTier;
};

export type FanslyTiersApiInput = {
	channelId: string;
};

export type FanslyTiersResponse = {
	success: boolean;
	data: Array<FanslyGetTeirsResponse> | null;
};

export type FanslyTipGoalsApiInput = {
	channelId: string;
	id?: string;
};

export type FanslyTipGoalsResponse = {
	success: boolean;
	data: Array<FanslyGetTipGoalsResponse> | null;
};

export type FanslyTransaction = {
	id: string;
	type: "deposit" | "withdrawal" | "tip_sent" | "tip_received" | "subscription" | "post_purchase";
	amount: number;
	status: "pending" | "completed" | "failed";
	createdAt: number;
	description: string;
	correlationId?: string;
	currency?: string;
};

export type FanslyTransactionsList = {
	total: number;
	data: Array<FanslyTransaction>;
} | null;

export type FanslyTypingApiInput = {
	channelId: string;
	groupId: string;
};

export type FanslyTypingResponse = {
	success: boolean;
	data: {
		success: boolean;
		response: null;
	} | null;
};

export type FanslyUnblockResponse = {
	success: boolean;
	data: FanslyAccountDetail;
};

export type FanslyUnlikeMessageResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyUnlikePostResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyUnmuteResponse = {
	success: boolean;
	data: FanslyAccountDetail;
};

export type FanslyUnreadMessagesResponse = {
	success: boolean;
	data: FanslyUnreadMessagesResponsePayload;
};

export type FanslyUnreadMessagesResponsePayload = {
	messageInteractions: Array<FanslyMessageInteraction>;
	total: number;
} | null;

export type FanslyUnvipResponse = {
	success: boolean;
	data: FanslyAccountDetail;
};

export type FanslyUpdateMediaPermissionsApiInput = {
	channelId: string;
	id: string;
	offerKind?: "media" | "bundle";
	permissions: (Array<{
		price?: number;
		following?: boolean;
		subscribed?: boolean;
		subscription?: {
			id: string;
			name?: string;
			before?: number;
			after?: number;
		};
		list?: {
			id: string;
			label?: string;
		};
		validAfter?: number | null;
		validBefore?: number | null;
	}> | Array<{
		id?: string;
		flags: number;
		verificationFlags?: number | null;
		metadata?: string | null;
		validAfter?: number | null;
		validBefore?: number | null;
		price?: number;
		type?: number;
		accountId?: string;
		accountMediaId?: string;
		verificationMetadata?: string | null;
	}>);
	price?: 0;
	whitelist?: Array<{
		accountId: string;
		permissionFlags: number;
	}>;
	tags?: Array<unknown>;
};

export type FanslyUser = {
	id: string;
	username: string;
	displayName?: unknown;
	avatar?: {
		id: string;
		type: number;
		status: number;
		accountId: string;
		mimetype: string;
		flags: number;
		filename: string;
		location: string;
		width: number;
		height: number;
		metadata: string;
		updatedAt: number;
		createdAt: number;
		variants: Array<{
			id: string;
			type: number;
			status: number;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		}>;
		variantHash: Record<string, unknown>;
		locations: Array<{
			locationId: string;
			location: string;
		}>;
	} | null;
	flags: number;
	version: number;
	followCount: number;
	followsYou?: boolean;
	subscriberCount: number;
	permissions?: unknown;
	statusId: number;
	lastSeenAt: number;
	accountMediaLikes: number;
	streaming?: unknown;
	postLikes: number;
	profileAccessFlags: number;
	profileFlags: number;
	profileAccess: boolean;
} | null;

export type FanslyUserTargetApiInput = {
	channelId: string;
	userId: string;
	username?: string;
};

export type FanslyVaultAlbum = {
	id: string;
	accountId: string;
	pos: number;
	title: string | null;
	description: string | null;
	type: number;
	status: number;
	itemCount: number;
	lastItemId: string;
	version: number;
	createdAt: number;
} | null;

export type FanslyVaultAlbumApiInput = {
	channelId: string;
	vaultId: string;
	params?: {
		mediaType?: "1" | "2";
		search?: string;
		before?: number;
		after?: number;
	};
};

export type FanslyVaultAlbumCreateApiInput = {
	channelId: string;
	name: string;
	description?: string;
	mediaIds?: Array<string>;
};

export type FanslyVaultAlbumCreateResponse = {
	success: boolean;
	data: FanslyVaultAlbum;
};

export type FanslyVaultAlbumResponse = {
	success: boolean;
	data: MediaVaultAlbumResponse;
};

export type FanslyVaultApiInput = {
	channelId: string;
};

export type FanslyVaultResponse = {
	success: boolean;
	data: MediaVaultResponse;
};

export type FanslyVipResponse = {
	success: boolean;
	data: FanslyAccountDetail;
};

export type FanslyWall = {
	id: string;
	name: string;
	description: string;
	metadata?: unknown;
	defaultWall: boolean;
	mainWall: boolean;
	private: number;
	pos: number;
} | null;

export type FanslyWallCreateResponse = {
	success: boolean;
	data: FanslyWall;
};

export type FanslyWallDeleteApiInput = {
	channelId: string;
	wallId: string;
};

export type FanslyWallDeleteResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyWallOrderApiInput = {
	channelId: string;
	wallOrder: Array<string>;
};

export type FanslyWallOrderResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyWallPostAddApiInput = {
	channelId: string;
	postId: string;
	wallIds: Array<string>;
};

export type FanslyWallPostAddResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyWallPostRemoveApiInput = {
	channelId: string;
	postId: string;
	wallId: string;
};

export type FanslyWallPostRemoveResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type FanslyWallet = {
	id: number;
	accountId: string;
	balance: number;
	type: number;
	walletVersion: number;
	flags: number;
} | null;

export type FanslyWalletApiInput = {
	channelId: string;
};

export type FanslyWalletResponse = {
	success: boolean;
	data: FanslyWallet;
};

export type FanslyWalletTransactionsApiInput = {
	channelId: string;
	before?: (string | number);
	after?: (string | number);
	limit?: number;
	offset?: number;
};

export type FanslyWalletTransactionsResponse = {
	success: boolean;
	data: FanslyWallet;
};

export type FanslyWalletsApiInput = {
	channelId: string;
};

export type FanslyWalletsResponse = {
	success: boolean;
	data: FanslyWallet;
};

export type FanslyWallsApiInput = {
	channelId: string;
	correlationPostIds?: Array<string>;
};

export type FanslyWallsResponse = {
	success: boolean;
	data: Array<FanslyGetWallsResponse> | null;
};

export type FanvueAccountHealth = {
	totalWarnings: number;
	totalRemovedMedia: number;
	totalInReviewMedia: number;
} | null;

export type FanvueAccountWarningsPage = {
	data: Array<{
		createdAt: string;
		isFinal: boolean;
		violationType: "age_role_play" | "ai_bestiality" | "ai_content_resembling_well_known_copyrighted_characters" | "ai_content_sexualising_disability" | "ai_gore_graphic_content" | "ai_image_based_sexual_abuse" | "ai_non_consensual_acts" | "ai_underage" | "bestiality" | "bullying_harassment" | "csam" | "dangerous_behaviours" | "depiction_or_promotion_of_firearms" | "emotional_manipulation_for_financial_solicitation" | "elevated_chargeback_rate" | "gore_graphic_content" | "hate_speech" | "image_based_sexual_abuse" | "impersonation" | "inappropriate_or_offensive_representation_ai_generated_content" | "kyc_does_not_match" | "misleading_bio" | "misleading_claims_of_human_identity" | "missing_ai_disclosure" | "non_consensual_acts" | "non_consensual_use_of_likenesses" | "off_platform_activity" | "other_prohibited_content" | "possible_scam" | "promotion_of_incest" | "promotion_of_self_harm_and_suicide" | "public_profile_media_not_eligible_for_discovery" | "real_life_meet_ups" | "reference_to_drug_or_drug_paraphernalia" | "stolen_content" | "terms_and_conditions_violation" | "underage_face_filter_on_a_real_model" | "underage_user" | "underage_visible_in_content" | "unverified_co_creator" | "urine_consumption";
		notes: string | null;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueAddCustomListMembersResponse = {
	added: number;
	skipped: number;
} | null;

export type FanvueApiBaseInput = {
	channelId: string;
	[key: string]: unknown;
};

export type FanvueAttachMediaResponse = {
	addedCount: number;
} | null;

export type FanvueAutomatedMessage = {
	trigger: "new_subscriber" | "new_follower" | "subscription_canceled" | "re_subscribed" | "renewed" | "new_purchase" | "first_message_reply";
	enabled: boolean;
	text: string | null;
	price: number | null;
	mediaUuids: Array<string>;
	mediaPreviewUuid: string | null;
	updatedAt: string | null;
} | null;

export type FanvueBatchStatusesResponse = Record<string, {
	isOnline: boolean;
	lastSeenAt: string | null;
}> | null;

export type FanvueBlockedUsersPage = {
	data: Array<{
		uuid: string;
		handle: string;
		displayName: string;
		avatarUrl: string | null;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueBulkFanInsightsResponse = {
	results: Record<string, {
		status: "subscriber" | "expired" | "follower" | "not_contactable";
		spending: {
			lastPurchaseAt: string | null;
			total: {
				gross: number;
				total: number;
			};
			maxSinglePayment: {
				gross: number;
				total: number;
			};
			sources: Record<string, {
				gross: number;
				total: number;
			}>;
		};
		subscription: {
			createdAt: string | null;
			renewsAt: string | null;
			autoRenewalEnabled: boolean;
		};
	} | null>;
	errors: Array<{
		fanUuid: string;
		code: "NOT_FOUND" | "INTERNAL";
		message: string;
	}>;
} | null;

export type FanvueBulkMediaApiInput = {
	channelId: string;
	ids: Array<string>;
	variants?: string;
	[key: string]: unknown;
};

export type FanvueBulkMediaResponse = {
	results: Record<string, ({
		uuid: string;
		status: "created" | "processing" | "ready" | "error";
		createdAt: string | null;
		caption: string | null;
		description: string | null;
		name: string | null;
		mediaType: "image" | "video" | "audio" | "document";
		recommendedPrice: number | null;
		url?: string;
		variants?: Array<{
			uuid: string;
			variantType: "blurred" | "main" | "thumbnail" | "thumbnail_gallery";
			displayPosition: number;
			url: string;
			width: number | null;
			height: number | null;
			lengthMs: number | null;
		}>;
		purchasedByFan?: boolean;
		tags?: {
			description: string | null;
			tags: Array<string>;
			nsfwCategory: Array<string>;
			sexActs: Array<string>;
			bodyParts: Array<string>;
			people: Array<string>;
			sexObjects: Array<string>;
			setting: Array<string>;
			position: Array<string>;
			skinColor: Array<string>;
			bodyType: Array<string>;
			hairColor: Array<string>;
			otherTags: Array<string>;
			importantTags: Array<string>;
			isNsfw: boolean;
			mediaType: "image" | "video";
		} | null;
	} | {
		uuid: string;
		status: "created" | "processing" | "ready" | "error";
	} | null)>;
	errors: Array<{
		mediaUuid: string;
		code: "NOT_FOUND" | "INTERNAL";
		message: string;
	}>;
} | null;

export type FanvueChat = {
	createdAt: string | null;
	lastMessageAt: string | null;
	isRead: boolean;
	isMuted: boolean;
	unreadMessagesCount: number;
	user: {
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
		avatarUrl: string | null;
		registeredAt: string;
	};
	lastMessage: {
		text: string | null;
		type: "AUTOMATED_CANCELED" | "AUTOMATED_NEW_FOLLOWER" | "AUTOMATED_NEW_PURCHASE" | "AUTOMATED_NEW_SUBSCRIBER" | "AUTOMATED_RE_SUBSCRIBED" | "AUTOMATED_RENEWED" | "AUTOMATED_CHAT_MESSAGE_REPLY" | "AUTOMATED_FIRST_MESSAGE_REPLY" | "CHAT_TEXT_GENERATION" | "CHAT_TEXT_REPLY" | "CHAT_TEXT_REWRITE" | "SINGLE_RECIPIENT" | "TIP" | "VOICE_CALL" | "BROADCAST" | "GHOST_PROMOTION";
		uuid: string;
		sentAt: string | null;
		hasMedia: boolean | null;
		mediaType: "image" | "video" | "audio" | "document" | null;
		senderUuid: string;
		senderRole: "FAN" | "CREATOR" | "AGENCY" | "SYSTEM";
		sentByUserId: string | null;
		status?: "Sent" | "Delivered" | "Read" | null;
	} | null;
	isCreator?: boolean;
	online?: boolean;
	lastSeenAt?: string | null;
	customLists?: Array<{
		uuid: string;
		name: string;
	}>;
};

export type FanvueChatCreateResponse = {
	success: boolean;
	data: FanvueCreateChatResponse;
};

export type FanvueChatGetResponse = {
	success: boolean;
	data: (FanvueChat & Record<string, unknown> | null);
};

export type FanvueChatListResponse = {
	success: boolean;
	data: {
		data: Array<FanvueChat>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueChatMassDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueChatMassListResponse = {
	success: boolean;
	data: {
		data: Array<FanvueMassMessage>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueChatMassUpdateResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueChatMedia = {
	uuid: string;
	messageUuid: string;
	mediaType: "image" | "video" | "audio" | "document" | "unknown";
	created_at: string | null;
	sentAt: string | null;
	ownerUuid: string;
	name: string | null;
	variants?: Array<{
		variantType: "main" | "thumbnail" | "thumbnail_gallery" | "blurred";
		displayPosition: number;
		url: string;
		width: number | null;
		height: number | null;
		lengthMs: number | null;
	}>;
	purchasedAt?: string | null;
	pricing?: {
		USD: {
			price: number;
		};
	} | null;
	amountPaid?: {
		USD: {
			price: number;
		};
	} | null;
};

export type FanvueChatMediaResponse = {
	success: boolean;
	data: {
		data: Array<FanvueChatMedia>;
		nextCursor: string | null;
	} | null;
};

export type FanvueChatMessage = {
	uuid: string;
	text: string | null;
	sentAt: string | null;
	sender: {
		uuid: string;
		handle: string;
	};
	recipient: {
		uuid?: string;
		handle?: string;
	};
	hasMedia: boolean | null;
	mediaType: "image" | "video" | "audio" | "document" | null;
	mediaUuids: Array<string>;
	mediaPreviewUuid: string | null;
	type: "AUTOMATED_CANCELED" | "AUTOMATED_NEW_FOLLOWER" | "AUTOMATED_NEW_PURCHASE" | "AUTOMATED_NEW_SUBSCRIBER" | "AUTOMATED_RE_SUBSCRIBED" | "AUTOMATED_RENEWED" | "AUTOMATED_CHAT_MESSAGE_REPLY" | "AUTOMATED_FIRST_MESSAGE_REPLY" | "CHAT_TEXT_GENERATION" | "CHAT_TEXT_REPLY" | "CHAT_TEXT_REWRITE" | "SINGLE_RECIPIENT" | "TIP" | "VOICE_CALL" | "BROADCAST" | "GHOST_PROMOTION";
	pricing: {
		USD: {
			price: number;
		};
	} | null;
	purchasedAt: string | null;
	tipSource: "chat" | "post" | "media_link" | null;
	sentByUserId: string | null;
	isRead: boolean;
};

export type FanvueChatMessageDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueChatMessageGetResponse = {
	success: boolean;
	data: (FanvueChatMessage & Record<string, unknown> | null);
};

export type FanvueChatMessageMediaResponse = {
	success: boolean;
	data: FanvueResolveMessageMediaResponse;
};

export type FanvueChatMessageSendResponse = {
	success: boolean;
	data: FanvueSendMessageResponse;
};

export type FanvueChatMessagesBatchResponse = {
	success: boolean;
	data: FanvueChatMessagesBatchResponsePayload;
};

export type FanvueChatMessagesBatchResponsePayload = {
	byChat: Record<string, ({
		messages: Array<{
			uuid: string;
			text: string | null;
			sentAt: string | null;
			sender: {
				uuid: string;
				handle: string;
			};
			recipient: {
				uuid?: string;
				handle?: string;
			};
			hasMedia: boolean | null;
			mediaType: "image" | "video" | "audio" | "document" | null;
			mediaUuids: Array<string>;
			mediaPreviewUuid: string | null;
			type: "AUTOMATED_CANCELED" | "AUTOMATED_NEW_FOLLOWER" | "AUTOMATED_NEW_PURCHASE" | "AUTOMATED_NEW_SUBSCRIBER" | "AUTOMATED_RE_SUBSCRIBED" | "AUTOMATED_RENEWED" | "AUTOMATED_CHAT_MESSAGE_REPLY" | "AUTOMATED_FIRST_MESSAGE_REPLY" | "CHAT_TEXT_GENERATION" | "CHAT_TEXT_REPLY" | "CHAT_TEXT_REWRITE" | "SINGLE_RECIPIENT" | "TIP" | "VOICE_CALL" | "BROADCAST" | "GHOST_PROMOTION";
			pricing: {
				USD: {
					price: number;
				};
			} | null;
			purchasedAt: string | null;
			tipSource: "chat" | "post" | "media_link" | null;
			sentByUserId: string | null;
			isRead: boolean;
		}>;
		hasMore: boolean;
		oldestMessageUuid: string | null;
	} | {
		error: string;
	})>;
} | null;

export type FanvueChatMessagesResponse = {
	success: boolean;
	data: {
		data: Array<FanvueChatMessage>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueChatMessagesStatusesResponse = {
	success: boolean;
	data: FanvueBatchStatusesResponse;
};

export type FanvueChatReadResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueChatTypingResponse = {
	success: boolean;
	data: {
		success?: boolean;
		accepted?: boolean;
		status?: "accepted";
		message?: string;
		[key: string]: unknown;
	} | null;
};

export type FanvueChatUnreadResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueCollectionsCreateResponse = {
	success: boolean;
	data: FanvueContentCollection;
};

export type FanvueCollectionsDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueCollectionsRenameResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueCollectionsResponse = {
	success: boolean;
	data: FanvueCollectionsResponsePayload;
};

export type FanvueCollectionsResponsePayload = {
	data: Array<{
		uuid: string;
		label: string;
		createdAt: string | null;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
	};
} | null;

export type FanvueCompleteUploadSessionResponse = {
	status: "created" | "processing" | "ready" | "error";
} | null;

export type FanvueContentCollection = {
	uuid: string;
	label: string;
	createdAt: string | null;
} | null;

export type FanvueCreateChatResponse = {
	message: string;
} | null;

export type FanvueCreateCommentApiInput = {
	channelId: string;
	postUuid: string;
	text: string;
	[key: string]: unknown;
};

export type FanvueCreateFolderApiInput = {
	channelId: string;
	name: string;
	[key: string]: unknown;
};

export type FanvueCreatePostApiInput = {
	channelId: string;
	text?: string;
	mediaUuids?: Array<string>;
	audience: "subscribers" | "followers-and-subscribers";
	price?: number;
	publishAt?: string;
	[key: string]: unknown;
};

export type FanvueCreatePostCommentResponse = {
	uuid: string;
	text: string;
	createdAt: string;
	updatedAt: string | null;
} | null;

export type FanvueCreatePostResponse = {
	uuid: string;
	createdAt: string;
	text: string | null;
	price: number | null;
	mediaPreviewUuid: string | null;
	audience: "subscribers" | "followers-and-subscribers";
	publishAt: string | null;
	publishedAt: string | null;
	expiresAt: string | null;
} | null;

export type FanvueCreatorListUuidApiInput = {
	channelId: string;
	creatorUserUuid: string;
	uuid: string;
	[key: string]: unknown;
};

export type FanvueCreatorUserUuidApiInput = {
	channelId: string;
	creatorUserUuid: string;
	userUuid: string;
	[key: string]: unknown;
};

export type FanvueCreatorUuidApiInput = {
	channelId: string;
	creatorUserUuid: string;
	[key: string]: unknown;
};

export type FanvueCustomList = {
	uuid: string;
	name: string;
	createdAt: string | null;
} | null;

export type FanvueCustomListSummary = {
	uuid: string;
	name: string;
	membersCount: number;
	createdAt: string | null;
};

export type FanvueDeleteCommentApiInput = {
	channelId: string;
	postId: string;
	externalCommentId: string;
	[key: string]: unknown;
};

export type FanvueEarningsDatum = {
	date: string;
	gross: number;
	net: number;
	currency: string | null;
	source: "all" | "affiliate" | "appStore" | "checkoutLink" | "fanExperience" | "mediaLink" | "message" | "post" | "referral" | "renewal" | "subscription" | "tip" | "giveaway" | "refund" | "chargeback";
	transactionOrderId: string;
	transactionOrderStatus: "availableForPayout" | "pendingBalance";
	messageUuid?: string;
	messageType?: "AUTOMATED_CANCELED" | "AUTOMATED_NEW_FOLLOWER" | "AUTOMATED_NEW_PURCHASE" | "AUTOMATED_NEW_SUBSCRIBER" | "AUTOMATED_RE_SUBSCRIBED" | "AUTOMATED_RENEWED" | "AUTOMATED_FIRST_MESSAGE_REPLY" | "AUTOMATED_CHAT_MESSAGE_REPLY" | "BROADCAST" | "CHAT_TEXT_GENERATION" | "CHAT_TEXT_REWRITE" | "CHAT_TEXT_REPLY" | "GHOST_PROMOTION" | "MARKETING_KYC" | "TIP" | "LOCKED_MESSAGE_UNLOCKED" | "VOICE_CALL" | "SINGLE_RECIPIENT";
	postUuid?: string;
	tipContext?: "post" | "message";
	user: {
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
	} | null;
};

export type FanvueEarningsPercentile = {
	percentile: number;
} | null;

export type FanvueEarningsSummary = {
	totals: {
		allTime: {
			gross: number;
			net: number;
		};
		thisMonth: {
			gross: number;
			net: number;
			previousMonthGross: number;
			previousMonthNet: number;
			grossChangePercentage: number | null;
			netChangePercentage: number | null;
		};
	};
	breakdownBySource: {
		subs: {
			gross: number;
			net: number;
		};
		messages: {
			gross: number;
			net: number;
		};
		posts: {
			gross: number;
			net: number;
		};
		tips: {
			gross: number;
			net: number;
		};
		referrals: {
			gross: number;
			net: number;
		};
		renewals: {
			gross: number;
			net: number;
		};
		other: {
			gross: number;
			net: number;
		};
	};
	earningsByType: {
		renewals: {
			gross: number;
			net: number;
		};
		messages: {
			gross: number;
			net: number;
		};
		tips: {
			gross: number;
			net: number;
		};
		subs: {
			gross: number;
			net: number;
		};
	};
	overTime: Array<{
		periodStart: string;
		gross: number;
		net: number;
	}>;
	averageByDayOfWeek: {
		"1": number;
		"2": number;
		"3": number;
		"4": number;
		"5": number;
		"6": number;
		"7": number;
	};
	averageByHourOfDay: Record<string, number>;
	period: {
		startDate: string | null;
		endDate: string | null;
		granularity: "day" | "week";
		timezone: string;
	};
} | null;

export type FanvueFanInsight = {
	status: "subscriber" | "expired" | "follower" | "not_contactable";
	spending: {
		lastPurchaseAt: string | null;
		total: {
			gross: number;
			total: number;
		};
		maxSinglePayment: {
			gross: number;
			total: number;
		};
		sources: Record<string, {
			gross: number;
			total: number;
		}>;
	};
	subscription: {
		createdAt: string | null;
		renewsAt: string | null;
		autoRenewalEnabled: boolean;
	};
} | null;

export type FanvueFanProfile = {
	uuid: string;
	handle: string;
	displayName: string;
	nickname: string | null;
	isTopSpender: boolean;
	avatarUrl: string | null;
	registeredAt: string;
} | null;

export type FanvueFanRetentionSummary = {
	snapshots: Array<{
		periodStart: string;
		paidActiveFansCount: number;
		prevPaidActiveFansCount: number;
		paidChurnedFansCount: number;
		paidRetainedFansCount: number;
		paidNewFansCount: number;
		paidReactivatedFansCount: number;
		paidFanChurnRate: number;
		paidFanNrr: number;
		paidReactivationRate: number;
		revenueCurrent: number;
		revenuePrevious: number;
		revenueRetained: number;
		revenueLost: number;
		revenueNewFans: number;
		revenueReactivatedFans: number;
		ltvSimple: number;
		ltvWeighted: number;
		totalUniqueFans: number;
		freeActiveFansCount: number;
		freeRetainedFansCount: number;
		freeNewFansCount: number;
		freeReactivatedFansCount: number;
		freeChurnedFansCount: number;
		freeFanChurnRate: number;
		freeToPaidConversionCount: number;
		totalActiveFansCount: number;
		weeklyPostCount: number;
		weeklyPostingDays: number;
		weeklySubscriberOnlyPosts: number;
		weeklyFreePosts: number;
		weeklyPpvPosts: number;
		weeklyAvgMediaPerPost: number;
		weeklyPctPostsWithMedia: number;
		weeklyAvgLikesPerPost: number;
		weeklyAvgCommentsPerPost: number;
		weeklySingleMessagesSent: number;
		weeklyBroadcastMessagesSent: number;
		weeklyUniqueFansMessaged: number;
		weeklyAvgResponseTimeHours: number;
		weeklyPctRespondedWithin1h: number;
		weeklyPctRespondedWithin4h: number;
		weeklyPctRespondedWithin12h: number;
		weeklyFansRespondedCount: number;
		weeklyFanResponseRate: number;
	}>;
} | null;

export type FanvueFlaggedMediaPage = {
	data: Array<{
		uuid: string;
		mediaType: "image" | "video" | "audio" | "document" | "unknown";
		moderationStatus: "in_review" | "removed";
		createdAt: string;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueFolderApiInput = {
	channelId: string;
	folderName: string;
	[key: string]: unknown;
};

export type FanvueFolderMediaApiInput = {
	channelId: string;
	folderName: string;
	mediaUuid: string;
	[key: string]: unknown;
};

export type FanvueFolderMediaListResponse = {
	data: Array<{
		uuid: string;
		status: "created" | "processing" | "ready" | "error";
		createdAt: string | null;
		caption: string | null;
		description: string | null;
		name: string | null;
		mediaType: "image" | "video" | "audio" | "document";
		recommendedPrice: number | null;
		url?: string;
		variants?: Array<{
			uuid: string;
			variantType: "blurred" | "main" | "thumbnail" | "thumbnail_gallery";
			displayPosition: number;
			url: string;
			width: number | null;
			height: number | null;
			lengthMs: number | null;
		}>;
		purchasedByFan?: boolean;
		tags?: {
			description: string | null;
			tags: Array<string>;
			nsfwCategory: Array<string>;
			sexActs: Array<string>;
			bodyParts: Array<string>;
			people: Array<string>;
			sexObjects: Array<string>;
			setting: Array<string>;
			position: Array<string>;
			skinColor: Array<string>;
			bodyType: Array<string>;
			hairColor: Array<string>;
			otherTags: Array<string>;
			importantTags: Array<string>;
			isNsfw: boolean;
			mediaType: "image" | "video";
		} | null;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueFollowersPage = {
	data: Array<{
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
		avatarUrl: string | null;
		registeredAt: string;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueGrantMediaResponse = {
	entitlementId: string;
	status: "granted";
} | null;

export type FanvueInsightsEarningsPercentileResponse = {
	success: boolean;
	data: FanvueEarningsPercentile;
};

export type FanvueInsightsEarningsResponse = {
	success: boolean;
	data: {
		data: Array<FanvueEarningsDatum>;
		nextCursor: string | null;
	} | null;
};

export type FanvueInsightsEarningsSummaryResponse = {
	success: boolean;
	data: FanvueEarningsSummary;
};

export type FanvueInsightsFansBatchResponse = {
	success: boolean;
	data: {
		results: Record<string, FanvueFanInsight>;
		errors: Record<string, {
			error: "forbidden" | "not_found" | "internal";
		}>;
	} | null;
};

export type FanvueInsightsFansBulkResponse = {
	success: boolean;
	data: FanvueBulkFanInsightsResponse;
};

export type FanvueInsightsFansProfilesBatchResponse = {
	success: boolean;
	data: {
		results: Record<string, FanvueFanProfile>;
		errors: Record<string, {
			error: "forbidden" | "not_found" | "internal";
		}>;
	} | null;
};

export type FanvueInsightsFansResponse = {
	success: boolean;
	data: (FanvueFanInsight & unknown);
};

export type FanvueInsightsFansRetentionResponse = {
	success: boolean;
	data: FanvueFanRetentionSummary;
};

export type FanvueInsightsSpendingResponse = {
	success: boolean;
	data: {
		data: Array<FanvueSpendingDatum>;
		nextCursor: string | null;
	} | null;
};

export type FanvueInsightsSubscribersResponse = {
	success: boolean;
	data: {
		data: Array<FanvueSubscriberEvent>;
		nextCursor: string | null;
	} | null;
};

export type FanvueInsightsSubscribersTopSpendersResponse = {
	success: boolean;
	data: FanvueTopSpendersPage;
};

export type FanvueInsightsSubscribersUnsubscribeReasonsResponse = {
	success: boolean;
	data: FanvueUnsubscribeReasons;
};

export type FanvueListAutomatedMessagesResponse = {
	data: Array<{
		trigger: "new_subscriber" | "new_follower" | "subscription_canceled" | "re_subscribed" | "renewed" | "new_purchase" | "first_message_reply";
		enabled: boolean;
		text: string | null;
		price: number | null;
		mediaUuids: Array<string>;
		mediaPreviewUuid: string | null;
		updatedAt: string | null;
	}>;
} | null;

export type FanvueListMember = {
	uuid: string;
	displayName: string;
	handle: string;
	isCreator: boolean;
};

export type FanvueListMemberRemoveApiInput = {
	channelId: string;
	uuid: string;
	userUuid: string;
	[key: string]: unknown;
};

export type FanvueListPostsApiInput = {
	channelId: string;
	page?: number;
	size?: number;
	[key: string]: unknown;
};

export type FanvueListUuidApiInput = {
	channelId: string;
	uuid: string;
	[key: string]: unknown;
};

export type FanvueMassMessage = {
	uuid: string;
	text: string | null;
	status: "SENT" | "UNSENT" | "SENDING" | "FAILED" | "MODERATED" | "SCHEDULED";
	price: number | null;
	createdAt: string | null;
	publishedAt: string | null;
	scheduledAt: string | null;
	recipientCount: number;
	viewCount: number;
	purchaseCount: number;
	totalRevenue: number;
	mediaUuids: Array<string>;
	includedLists: {
		smartListIds: Array<"subscribers" | "auto_renewing" | "non_renewing" | "followers" | "free_trial_subscribers" | "expired_subscribers" | "spent_more_than_50" | "muted" | "creators">;
		smartListUuids: Array<"subscribers" | "auto_renewing" | "non_renewing" | "followers" | "free_trial_subscribers" | "expired_subscribers" | "spent_more_than_50" | "muted" | "creators">;
		customListUuids: Array<string>;
	};
	excludedLists: {
		smartListIds: Array<"subscribers" | "auto_renewing" | "non_renewing" | "followers" | "free_trial_subscribers" | "expired_subscribers" | "spent_more_than_50" | "muted" | "creators">;
		smartListUuids: Array<"subscribers" | "auto_renewing" | "non_renewing" | "followers" | "free_trial_subscribers" | "expired_subscribers" | "spent_more_than_50" | "muted" | "creators">;
		customListUuids: Array<string>;
	};
};

export type FanvueMeResponse = {
	success: boolean;
	data: FanvueUser;
};

export type FanvueMedia = {
	uuid: string;
	status: "created" | "processing" | "ready" | "error";
	createdAt: string | null;
	caption: string | null;
	description: string | null;
	name: string | null;
	mediaType: "image" | "video" | "audio" | "document";
	recommendedPrice: number | null;
	url?: string;
	variants?: Array<{
		uuid: string;
		variantType: "blurred" | "main" | "thumbnail" | "thumbnail_gallery";
		displayPosition: number;
		url: string;
		width: number | null;
		height: number | null;
		lengthMs: number | null;
	}>;
	purchasedByFan?: boolean;
	tags?: {
		description: string | null;
		tags: Array<string>;
		nsfwCategory: Array<string>;
		sexActs: Array<string>;
		bodyParts: Array<string>;
		people: Array<string>;
		sexObjects: Array<string>;
		setting: Array<string>;
		position: Array<string>;
		skinColor: Array<string>;
		bodyType: Array<string>;
		hairColor: Array<string>;
		otherTags: Array<string>;
		importantTags: Array<string>;
		isNsfw: boolean;
		mediaType: "image" | "video";
	} | null;
} | null;

export type FanvueMediaDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueMediaEntitledResponse = {
	success: boolean;
	data: FanvueMedia;
};

export type FanvueMediaGetUuidResponse = {
	success: boolean;
	data: FanvueMedia;
};

export type FanvueMediaGrantResponse = {
	success: boolean;
	data: FanvueGrantMediaResponse;
};

export type FanvueMediaLink = {
	uuid: string;
	url: string | null;
	price: number;
	mediaUuids: Array<string>;
	clicks: number;
	unlocks: number;
	earnings: number;
	createdAt: string;
} | null;

export type FanvueMediaLinkListResponse = {
	data: Array<{
		uuid: string;
		url: string | null;
		price: number;
		mediaUuids: Array<string>;
		clicks: number;
		unlocks: number;
		earnings: number;
		createdAt: string;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueMediaLinkPurchaseStatus = {
	purchased: boolean;
} | null;

export type FanvueMediaLinksCreateResponse = {
	success: boolean;
	data: FanvueMediaLink;
};

export type FanvueMediaLinksDeleteResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type FanvueMediaLinksPurchaseStatusResponse = {
	success: boolean;
	data: FanvueMediaLinkPurchaseStatus;
};

export type FanvueMediaLinksResponse = {
	success: boolean;
	data: FanvueMediaLinkListResponse;
};

export type FanvueMediaUpdateResponse = {
	success: boolean;
	data: FanvueUpdateMediaResponse;
};

export type FanvueMediaUploadSessionCompleteResponse = {
	success: boolean;
	data: FanvueCompleteUploadSessionResponse;
};

export type FanvueMediaUploadSessionCreateResponse = {
	success: boolean;
	data: FanvueUploadSession;
};

export type FanvueMediaUploadSessionPartUrlResponse = {
	success: boolean;
	data: string | null;
};

export type FanvueMessageApiInput = {
	channelId: string;
	userUuid: string;
	messageUuid: string;
	[key: string]: unknown;
};

export type FanvueMessageUuidApiInput = {
	channelId: string;
	messageUuid: string;
	[key: string]: unknown;
};

export type FanvueMessagesApiInput = {
	channelId: string;
	userUuid: string;
	page?: number;
	size?: number;
	[key: string]: unknown;
};

export type FanvueNotification = {
	uuid: string;
	createdAt: string;
	eventType: number;
	isRead: boolean;
	data: Record<string, unknown>;
	originator: {
		uuid: string;
		handle: string;
		displayName: string;
		avatarUrl: string | null;
		isCreator: boolean;
	} | null;
};

export type FanvueOnlineSubscribersResponse = {
	data: Array<{
		uuid: string;
		lastSeenAt: string | null;
	}>;
	count: number;
} | null;

export type FanvueOverviewMetrics = {
	followers: number;
	subscribers: number;
	posts: number;
	payToViewPosts: number;
	likes: number;
	earnings: number;
	earningsNet: number;
	earningsThisMonth: number;
	earningsThisMonthNet: number;
	earningsPerSubscriber: number;
	availableBalance: number;
	earningsFromSubscriptions: number;
	earningsFromMessages: number;
	earningsFromPosts: number;
	earningsFromTips: number;
	earningsFromReferrals: number;
	earningsFromRenewals: number;
	[key: string]: unknown;
} | null;

export type FanvuePaginationApiInput = {
	channelId: string;
	page?: number;
	size?: number;
	[key: string]: unknown;
};

export type FanvuePost = {
	uuid: string;
	createdAt: string;
	text: string | null;
	price: number | null;
	mediaPreviewUuid: string | null;
	audience: "subscribers" | "followers-and-subscribers";
	publishAt: string | null;
	publishedAt: string | null;
	expiresAt: string | null;
	mediaUuids: Array<string>;
	isPinned: boolean;
	likesCount: number;
	commentsCount: number;
	tips: {
		count: number;
		totalGross: number;
		totalNet: number;
	};
	collections: Array<{
		uuid: string;
		label: string;
	}>;
} | null;

export type FanvuePostComment = {
	uuid: string;
	text: string;
	user: {
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
	} | null;
	createdAt: string;
	updatedAt: string | null;
};

export type FanvuePostCommentDeleteResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type FanvuePostCommentResponse = {
	success: boolean;
	data: FanvueCreatePostCommentResponse;
};

export type FanvuePostCreateResponse = {
	success: boolean;
	data: FanvueCreatePostResponse;
};

export type FanvuePostLike = {
	user: {
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
		avatarUrl: string | null;
		registeredAt: string;
	} | null;
	createdAt: string;
};

export type FanvuePostListResponse = {
	success: boolean;
	data: FanvuePostsListResponsePayload;
};

export type FanvuePostSummary = {
	id?: string;
	platform?: string;
	text?: string | null;
	mediaUrls?: Array<string>;
	url?: string | null;
	createdAt: string;
	stats: {
		likes: number;
		comments: number;
	};
	mediaErrors: Array<{
		mediaUuid: string;
		status: string | null;
		code: string;
	}>;
	raw?: unknown;
	[key: string]: unknown;
};

export type FanvuePostTip = {
	user: {
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
		avatarUrl: string | null;
		registeredAt: string;
	} | null;
	createdAt: string | null;
	gross: number;
	net: number;
};

export type FanvuePostsCommentsResponse = {
	success: boolean;
	data: {
		data: Array<FanvuePostComment>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvuePostsDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvuePostsGetResponse = {
	success: boolean;
	data: FanvuePost;
};

export type FanvuePostsLikesResponse = {
	success: boolean;
	data: {
		data: Array<FanvuePostLike>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvuePostsListResponsePayload = {
	posts: Array<FanvuePostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
	};
	nextPage: number | null;
	pageCount: number;
	total: number | null;
	raw?: unknown;
} | null;

export type FanvuePostsPinResponse = {
	success: boolean;
	data: FanvuePost;
};

export type FanvuePostsRepostResponse = {
	success: boolean;
	data: FanvuePost;
};

export type FanvuePostsTipsResponse = {
	success: boolean;
	data: {
		data: Array<FanvuePostTip>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvuePostsUnpinResponse = {
	success: boolean;
	data: FanvuePost;
};

export type FanvuePostsUpdateResponse = {
	success: boolean;
	data: FanvuePost;
};

export type FanvueResolveMessageMediaResponse = {
	results: Record<string, {
		uuid: string;
		messageUuid: string;
		mediaType: "image" | "video" | "audio" | "document" | "unknown";
		created_at: string | null;
		sentAt: string | null;
		ownerUuid: string;
		name: string | null;
		variants?: Array<{
			variantType: "main" | "thumbnail" | "thumbnail_gallery" | "blurred";
			displayPosition: number;
			url: string;
			width: number | null;
			height: number | null;
			lengthMs: number | null;
		}>;
		purchasedAt?: string | null;
		pricing?: {
			USD: {
				price: number;
			};
		} | null;
		amountPaid?: {
			USD: {
				price: number;
			};
		} | null;
	} | null>;
	errors: Array<{
		mediaUuid: string;
		code: "NOT_IN_MESSAGE" | "INTERNAL";
		message: string;
	}>;
} | null;

export type FanvueSendMessageApiInput = {
	channelId: string;
	chatId: string;
	messageData: (CreateMessage & unknown);
	[key: string]: unknown;
};

export type FanvueSendMessageResponse = {
	messageUuid: string;
	localSuccess?: false;
} | null;

export type FanvueSmartList = {
	name: string;
	uuid: "subscribers" | "auto_renewing" | "non_renewing" | "followers" | "free_trial_subscribers" | "expired_subscribers" | "spent_more_than_50" | "muted" | "creators";
	count: number;
};

export type FanvueSpendingDatum = {
	date: string;
	gross: number;
	net: number;
	currency: string | null;
	source: "refund" | "chargeback";
	messageUuid?: string;
	postUuid?: string;
	user: {
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
	} | null;
};

export type FanvueSubscriber = {
	uuid: string;
	handle: string;
	displayName: string;
	nickname: string | null;
	isTopSpender: boolean;
	avatarUrl: string | null;
	registeredAt: string;
	subscription: {
		status: "active" | "cancelled" | "pending_confirmation" | "paused";
		price: number;
		amountPaid: number;
		currentPeriodStart: string;
		currentPeriodEnd: string | null;
		autoRenewalEnabled: boolean;
	} | null;
	firstSubscribedAt: string | null;
} | null;

export type FanvueSubscriberEvent = {
	date: string;
	total: number;
	newSubscribersCount: number;
	cancelledSubscribersCount: number;
};

export type FanvueSubscribersPage = {
	data: Array<{
		uuid: string;
		handle: string;
		displayName: string;
		nickname: string | null;
		isTopSpender: boolean;
		avatarUrl: string | null;
		registeredAt: string;
		subscription: {
			status: "active" | "cancelled" | "pending_confirmation" | "paused";
			price: number;
			amountPaid: number;
			currentPeriodStart: string;
			currentPeriodEnd: string | null;
			autoRenewalEnabled: boolean;
		} | null;
		firstSubscribedAt: string | null;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueSubscribersResponse = {
	success: boolean;
	data: FanvueSubscribersPage;
};

export type FanvueTemplateApiInput = {
	channelId: string;
	templateUuid: string;
	[key: string]: unknown;
};

export type FanvueTemplateFolder = {
	uuid: string;
	name: string;
};

export type FanvueTemplateMessage = {
	uuid: string;
	text: string | null;
	price: number | null;
	mediaUuids: Array<string>;
	mediaPreviewUuid: string | null;
	folderUuid: string | null;
	folderName: string | null;
} | null;

export type FanvueToolsAutomationsDeleteResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type FanvueToolsAutomationsResponse = {
	success: boolean;
	data: FanvueListAutomatedMessagesResponse;
};

export type FanvueToolsAutomationsUpsertResponse = {
	success: boolean;
	data: FanvueAutomatedMessage;
};

export type FanvueToolsListsCreateResponse = {
	success: boolean;
	data: FanvueCustomList;
};

export type FanvueToolsListsDeleteResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type FanvueToolsListsMembersAddResponse = {
	success: boolean;
	data: FanvueAddCustomListMembersResponse;
};

export type FanvueToolsListsMembersRemoveResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type FanvueToolsListsMembersResponse = {
	success: boolean;
	data: {
		data: Array<FanvueListMember>;
		pagination: {
			page: number;
			size: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueToolsListsResponse = {
	success: boolean;
	data: {
		data: Array<FanvueCustomListSummary>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueToolsListsUpdateResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type FanvueToolsSmartListsMembersResponse = {
	success: boolean;
	data: {
		data: Array<FanvueListMember>;
		pagination: {
			page: number;
			size: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueToolsSmartListsResponse = {
	success: boolean;
	data: Array<FanvueSmartList> | null;
};

export type FanvueToolsTemplateCreateResponse = {
	success: boolean;
	data: FanvueTemplateMessage;
};

export type FanvueToolsTemplateDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueToolsTemplateFoldersResponse = {
	success: boolean;
	data: {
		data: Array<FanvueTemplateFolder>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueToolsTemplateGetResponse = {
	success: boolean;
	data: FanvueTemplateMessage;
};

export type FanvueToolsTemplateListResponse = {
	success: boolean;
	data: {
		data: Array<FanvueTemplateMessage>;
		page?: number;
		size?: number;
		total?: number;
		pagination?: {
			page: number;
			size: number;
			total?: number;
			hasMore: boolean;
		};
	} | null;
};

export type FanvueTopSpendersPage = {
	data: Array<{
		gross: number;
		net: number;
		messages: number;
		user: {
			uuid: string;
			handle: string;
			displayName: string;
			nickname: string | null;
			isTopSpender: boolean;
			avatarUrl: string | null;
			registeredAt: string;
		};
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueTriggerApiInput = {
	channelId: string;
	trigger: string;
	[key: string]: unknown;
};

export type FanvueUnreadMessagesResponse = {
	unreadChatsCount: number;
	unreadMessagesCount: number;
	unreadNotifications: {
		newFollower: number;
		newPostComment: number;
		newPostLike: number;
		newPurchase: number;
		[key: string]: unknown;
	};
} | null;

export type FanvueUnsubscribeReasons = {
	reasons: Array<{
		reason: string;
		currentWeekCount: number;
		rollingCount: number;
	}>;
	currentWeekTotal: number;
	rollingTotal: number;
} | null;

export type FanvueUpdateMediaResponse = {
	uuid: string;
	name: string | null;
	caption: string | null;
	recommendedPrice: number | null;
} | null;

export type FanvueUpdateSubscriptionPriceResponse = {
	subscriptionPrice: number;
	subscribersMovedToReOptIn: boolean;
} | null;

export type FanvueUploadCompleteApiInput = {
	channelId: string;
	creatorUserUuid: string;
	uploadId: string;
	[key: string]: unknown;
};

export type FanvueUploadPartApiInput = {
	channelId: string;
	creatorUserUuid: string;
	uploadId: string;
	partNumber: number;
	[key: string]: unknown;
};

export type FanvueUploadSession = {
	mediaUuid: string;
	uploadId: string;
	partSize: number;
	maxParts: number;
	totalParts: number | null;
} | null;

export type FanvueUser = {
	uuid: string;
	email: string;
	handle: string;
	bio: string;
	displayName: string;
	isCreator: boolean;
	roles: Array<"creator" | "agency" | "agency_admin">;
	isDiscoverable: boolean;
	isInCuratedSection: boolean;
	createdAt: string;
	updatedAt: string | null;
	avatarUrl: string | null;
	bannerUrl: string | null;
	likesCount: number;
	fanCounts: {
		followersCount: number;
		subscribersCount: number;
	};
	contentCounts: {
		imageCount: number;
		videoCount: number;
		audioCount: number;
		postCount: number;
		payToViewPostCount: number;
	};
} | null;

export type FanvueUserAccount = {
	uuid: string;
	email: string;
	handle: string;
	displayName: string;
	isCreator: boolean;
	createdAt: string;
	updatedAt: string | null;
	avatarUrl: string | null;
	bannerUrl: string | null;
	bio: string;
	account: {
		status: "active" | "suspended";
		subscriptionPrice: number | null;
		earnings: {
			total: number;
			availableBalance: number;
			lastPayoutAt: string | null;
		};
		fans: {
			followers: number;
			subscribers: number;
		};
	};
} | null;

export type FanvueUserAccountHealthResponse = {
	success: boolean;
	data: FanvueAccountHealth;
};

export type FanvueUserAccountMediaFlaggedResponse = {
	success: boolean;
	data: FanvueFlaggedMediaPage;
};

export type FanvueUserAccountResponse = {
	success: boolean;
	data: FanvueUserAccount;
};

export type FanvueUserAccountWarningsResponse = {
	success: boolean;
	data: FanvueAccountWarningsPage;
};

export type FanvueUserActionApiInput = {
	channelId: string;
	userId: string;
	[key: string]: unknown;
};

export type FanvueUserBlockResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueUserBlockedResponse = {
	success: boolean;
	data: FanvueBlockedUsersPage;
};

export type FanvueUserFollowersResponse = {
	success: boolean;
	data: FanvueFollowersPage;
};

export type FanvueUserMeOverviewResponse = {
	success: boolean;
	data: FanvueOverviewMetrics;
};

export type FanvueUserMessagesUnreadResponse = {
	success: boolean;
	data: FanvueUnreadMessagesResponse;
};

export type FanvueUserMuteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueUserNotificationsResponse = {
	success: boolean;
	data: {
		data: Array<FanvueNotification>;
		nextCursor: string | null;
	} | null;
};

export type FanvueUserSubscribersGetResponse = {
	success: boolean;
	data: FanvueSubscriber;
};

export type FanvueUserSubscribersOnlineResponse = {
	success: boolean;
	data: FanvueOnlineSubscribersResponse;
};

export type FanvueUserSubscriptionPriceUpdateResponse = {
	success: boolean;
	data: FanvueUpdateSubscriptionPriceResponse;
};

export type FanvueUserUnblockResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueUserUnmuteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueUserUuidApiInput = {
	channelId: string;
	userUuid: string;
	[key: string]: unknown;
};

export type FanvueUuidApiInput = {
	channelId: string;
	uuid: string;
	[key: string]: unknown;
};

export type FanvueVaultFolder = {
	name: string;
	createdAt: string | null;
	mediaCount: number;
} | null;

export type FanvueVaultFolderCreateResponse = {
	success: boolean;
	data: FanvueVaultFolder;
};

export type FanvueVaultFolderDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueVaultFolderGetResponse = {
	success: boolean;
	data: FanvueVaultFolder;
};

export type FanvueVaultFolderListResponse = {
	data: Array<{
		name: string;
		createdAt: string | null;
		mediaCount: number;
	}>;
	pagination: {
		page: number;
		size: number;
		hasMore: boolean;
		nextCursor?: string | null;
	};
} | null;

export type FanvueVaultFolderMediaAttachResponse = {
	success: boolean;
	data: FanvueAttachMediaResponse;
};

export type FanvueVaultFolderMediaDetachResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueVaultFolderMediaUpdateResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueVaultFolderRenameResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type FanvueVaultListApiInput = {
	channelId: string;
	page?: number;
	size?: number;
	mediaName?: string;
	[key: string]: unknown;
};

export type FanvueVaultMediaApiInput = {
	channelId: string;
	page?: number;
	size?: number;
	mediaType?: "image" | "video" | "audio" | "document";
	name: string;
	startDate?: string;
	endDate?: string;
	variants?: Array<"blurred" | "main" | "thumbnail" | "thumbnail_gallery">;
	sort?: "createdAt" | "addedAt";
	order?: "asc" | "desc";
	[key: string]: unknown;
};

export type FanvueVaultMediaGetBulkResponse = {
	success: boolean;
	data: FanvueBulkMediaResponse;
};

export type FanvueVaultMediaResponse = {
	success: boolean;
	data: FanvueFolderMediaListResponse;
};

export type FanvueVaultResponse = {
	success: boolean;
	data: FanvueVaultFolderListResponse;
};

export type FinalizeMedia = {
	mediaIds: Array<string>;
};

export type GetCalendarSchedule = {
	from?: string;
	to?: string;
	limit?: number | null;
	cursor?: string;
	channelId?: string;
};

export type GetMessageHistory = {
	platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MESSENGER" | "FACEBOOK" | "INSTAGRAM" | "MASTODON" | "BLUESKY" | "TWITTER";
	channelId: string;
	platformId: string;
	chatId: string;
	onlyfansFilterArgs?: {
		limit?: number;
		order?: "desc" | "asc";
		id?: string;
		skip_users?: string;
	};
	fanslyFilterArgs?: {
		limit?: number;
		before?: string;
		after?: string;
		groupId?: string;
		"ngsw-bypass"?: boolean;
	};
	fanvueFilterArgs?: {
		page?: number;
		size?: number;
	};
	filters?: {
		delayed?: boolean;
		status?: "DRAFT" | "FAILED" | "PENDING" | "PUBLISHED" | "REJECTED" | "SCHEDULED" | "PROCESSING" | "CANCELED";
		search?: string;
		offset?: number;
		limit?: number;
		cursor?: string;
		sort?: "desc" | "asc";
		start?: string | null;
		end?: string | null;
		channelIds?: Array<string> | null;
	};
	cursor?: string | null;
};

export type GoogleBusinessAccount = {
	name: string;
	accountId: string;
	accountName: string;
	type?: string;
	verificationState?: string;
	vettedState?: string;
	role?: string;
	[key: string]: unknown;
};

export type GoogleBusinessAggregatedMetrics = {
	totals: Array<GoogleBusinessMetricRecord>;
	breakdown: Array<GoogleBusinessMetricRecord>;
	partial?: boolean;
	warnings?: Array<{
		index: number;
		code: string;
		retryAfterSeconds?: number;
	}>;
	[key: string]: unknown;
} | null;

export type GoogleBusinessBaseInput = {
	channelId: string;
};

export type GoogleBusinessCommentsResponse = {
	success: boolean;
	data: GoogleBusinessReviewListResponse;
};

export type GoogleBusinessCreateCommentInput = {
	channelId: string;
	externalReviewId: string;
	externalCommentId?: string;
	messageData: (CreateComment & unknown);
};

export type GoogleBusinessCreateCommentResponse = {
	success: boolean;
	data: GoogleBusinessOwnerReply;
};

export type GoogleBusinessDeleteCommentInput = {
	channelId: string;
	externalReviewId: string;
	externalCommentId?: string;
};

export type GoogleBusinessDeleteCommentResponse = {
	success: boolean;
	data: GoogleBusinessDeleteCommentResponsePayload;
};

export type GoogleBusinessDeleteCommentResponsePayload = {
	success: boolean;
	[key: string]: unknown;
} | null;

export type GoogleBusinessDeletePostResult = {
	status: boolean;
	id: string;
	index?: number;
	channelId?: string;
	locationId?: string;
	resourceName?: string;
	localId?: string;
	outcome?: "deleted" | "failed" | "unconfirmed";
	localSuccess?: boolean;
	[key: string]: unknown;
};

export type GoogleBusinessDeletePostsInput = {
	channelId: string;
	posts: Array<{
		postId: string;
		locationId: string;
	}>;
};

export type GoogleBusinessDeletePostsResponse = {
	success: boolean;
	data: Array<GoogleBusinessDeletePostResult> | null;
};

export type GoogleBusinessGetLocationAnalyticsInput = {
	channelId: string;
	locationResourceName: string;
	startDate: string;
	endDate: string;
};

export type GoogleBusinessGetMultiLocationAnalyticsInput = {
	channelId: string;
	locationNames: Array<string>;
	startDate: string;
	endDate: string;
};

export type GoogleBusinessGetPostInput = {
	channelId: string;
	postId: string;
	locationId: string;
};

export type GoogleBusinessListCommentsInput = {
	channelId: string;
	locationName?: string;
	pageSize?: number;
	pageToken?: string;
};

export type GoogleBusinessListLocationsInput = {
	channelId: string;
	accountName?: string;
	pageSize?: number;
	pageToken?: string;
};

export type GoogleBusinessListMediaInput = {
	channelId: string;
	locationName: string;
	pageSize?: number;
	pageToken?: string;
};

export type GoogleBusinessLocalPost = {
	name: string;
	languageCode?: string;
	summary?: string;
	topicType?: string;
	state?: string;
	searchUrl?: string;
	createTime?: string;
	updateTime?: string;
	alertType?: string;
	callToAction?: {
		actionType: string;
		url?: string;
		[key: string]: unknown;
	};
	media?: Array<{
		name?: string;
		mediaFormat?: string;
		googleUrl?: string;
		sourceUrl?: string;
		sourceUri?: string;
		[key: string]: unknown;
	}>;
	event?: {
		title?: string;
		schedule?: Record<string, unknown>;
		[key: string]: unknown;
	};
	offer?: {
		couponCode?: string;
		redeemOnlineUrl?: string;
		termsConditions?: string;
		[key: string]: unknown;
	};
	[key: string]: unknown;
} | null;

export type GoogleBusinessLocation = {
	name: string;
	title: string;
	storeCode?: string;
	languageCode?: string;
	categories?: {
		primaryCategory?: {
			name?: string;
			displayName?: string;
		};
		additionalCategories?: Array<{
			name?: string;
			displayName?: string;
		}>;
	};
	storefrontAddress?: {
		regionCode?: string;
		languageCode?: string;
		postalCode?: string;
		administrativeArea?: string;
		locality?: string;
		addressLines?: Array<string>;
	};
	websiteUri?: string;
	[key: string]: unknown;
};

export type GoogleBusinessLocationAnalyticsResponse = {
	success: boolean;
	data: GoogleBusinessLocationMetrics;
};

export type GoogleBusinessLocationMetrics = {
	locationId: string;
	businessBookings?: number;
	businessConversations?: number;
	businessDirectionRequests?: number;
	businessFoodOrders?: number;
	businessImpressionsDesktopMaps?: number;
	businessImpressionsDesktopSearch?: number;
	businessImpressionsMobileMaps?: number;
	businessImpressionsMobileSearch?: number;
	callClicks?: number;
	websiteClicks?: number;
	partial?: boolean;
	[key: string]: unknown;
} | null;

export type GoogleBusinessLocationsResponse = {
	success: boolean;
	data: GoogleBusinessLocationsResponsePayload;
};

export type GoogleBusinessLocationsResponsePayload = {
	locations?: Array<GoogleBusinessLocation>;
	nextPageToken?: string;
	[key: string]: unknown;
} | null;

export type GoogleBusinessMeResponse = {
	success: boolean;
	data: GoogleBusinessMeResponsePayload;
};

export type GoogleBusinessMeResponsePayload = {
	accounts?: Array<GoogleBusinessAccount>;
	nextPageToken?: string;
	[key: string]: unknown;
} | null;

export type GoogleBusinessMediaItem = {
	name: string;
	googleUrl?: string;
	thumbnailUrl?: string;
	createTime?: string;
	locationAttachmentType?: {
		category?: string;
	};
	dimensions?: {
		widthPixels?: number;
		heightPixels?: number;
	};
	[key: string]: unknown;
};

export type GoogleBusinessMediaListResponse = {
	mediaItems?: Array<GoogleBusinessMediaItem>;
	totalMediaItemCount?: number;
	nextPageToken?: string;
	[key: string]: unknown;
} | null;

export type GoogleBusinessMediaResponse = {
	success: boolean;
	data: GoogleBusinessMediaListResponse;
};

export type GoogleBusinessMetricRecord = {
	locationId: string;
	metricDate: string;
	metricType: string;
	metricValue: number;
	[key: string]: unknown;
};

export type GoogleBusinessMultiLocationAnalyticsResponse = {
	success: boolean;
	data: GoogleBusinessAggregatedMetrics;
};

export type GoogleBusinessNotificationSetting = {
	name: string;
	pubsubTopic: string;
	notificationTypes?: Array<string>;
	[key: string]: unknown;
} | null;

export type GoogleBusinessOwnerReply = {
	comment: string;
	updateTime: string;
	[key: string]: unknown;
} | null;

export type GoogleBusinessPostResponse = {
	success: boolean;
	data: GoogleBusinessLocalPost;
};

export type GoogleBusinessReview = {
	name?: string;
	reviewId: string;
	reviewer?: unknown;
	starRating?: string;
	comment?: string;
	createTime?: string;
	updateTime?: string;
	reviewReply?: GoogleBusinessOwnerReply;
	[key: string]: unknown;
};

export type GoogleBusinessReviewListResponse = {
	reviews?: Array<GoogleBusinessReview>;
	averageRating?: number;
	totalReviewCount?: number;
	nextPageToken?: string;
	[key: string]: unknown;
} | null;

export type GoogleBusinessSubscribeNotificationsInput = {
	channelId: string;
	accountName?: string;
};

export type GoogleBusinessSubscribeNotificationsResponse = {
	success: boolean;
	data: GoogleBusinessNotificationSetting;
};

export type HideItem = {
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	channelId?: string | null;
	inboxItemId?: string;
	externalCommentId?: string;
	externalPostId?: string;
	isHiding?: boolean;
	syncToPlatform?: boolean;
};

export type InboxDeleteItemResponse = {
	success: boolean;
	error?: string;
	data: null;
};

export type InboxHideItemResponse = {
	success: boolean;
	error?: string;
	data: null;
};

export type InboxItem = {
	data: {
		id: string;
		type: "MENTION" | "COMMENT" | "MESSAGE" | "REVIEW";
		platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
		platformId: string;
		channelId: string;
		user: InboxUser;
		text: string | null;
		isRead: boolean;
		isPinned: boolean;
		isArchived: boolean;
		priority: "LOW" | "NORMAL" | "MEDIUM" | "HIGH" | "URGENT" | null;
		isAiAssisted?: boolean | null;
		tags?: Array<{
			id: string;
			name: string;
			color: string;
		}>;
		createdAt: string;
		updatedAt: string;
	};
	success: boolean;
	error?: string;
};

export type InboxLikeItemResponse = {
	success: true;
	data: {
		id: string;
		isLiked: true;
	};
};

export type InboxListResponse = {
	data: {
		items: Array<InboxItem>;
		conversations?: Record<string, Array<InboxItem>>;
		comments?: Array<InboxItem>;
		mentions?: Array<InboxItem>;
		counts?: {
			total: number;
			unread: number;
			urgent: number;
		};
		nextCursor?: string | null;
	};
	success: boolean;
	error?: string;
};

export type InboxMarkReadResponse = {
	success: boolean;
	error?: string;
	data: {
		inboxItemId: string;
		isRead: boolean;
	} | null;
};

export type InboxMessage = {
	id: string;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	platformId: string;
	text: string | null;
	media?: Array<{
		id: string;
		url: string;
		type: string;
	}>;
	sentBy: (InboxUser & unknown);
	timestamp: string;
	isDeleted?: boolean;
};

export type InboxMessageHistoryResponse = {
	data: {
		messages: Array<InboxMessage>;
		nextCursor?: string | null;
		totalCount?: number;
	};
	success: boolean;
	error?: string;
};

export type InboxReportItemResponse = {
	success: boolean;
	error?: string;
	data: null;
};

export type InboxSendCommentResponse = {
	success: boolean;
	error?: string;
	data: {
		commentId: string;
		platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
		postId?: string | null;
	} | null;
};

export type InboxSendMessageResponse = {
	partial?: boolean;
	retryable?: boolean;
	success: boolean;
	error?: string;
	data: {
		messageIds: Array<string>;
		messageId: string | null;
		platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
		timestamp: string;
	} | null;
};

export type InboxUnlikeItemResponse = {
	success: true;
	data: {
		id: string;
		isLiked: false;
	};
};

export type InboxUpdateArchivedResponse = {
	success: boolean;
	error?: string;
	data: {
		inboxItemId: string;
		isArchived: boolean;
	} | null;
};

export type InboxUpdatePinResponse = {
	success: boolean;
	error?: string;
	data: {
		inboxItemId: string;
		isPinned: boolean;
	} | null;
};

export type InboxUpdatePriorityResponse = {
	success: boolean;
	error?: string;
	data: {
		inboxItemId: string;
		priority: "LOW" | "NORMAL" | "MEDIUM" | "HIGH" | "URGENT";
	} | null;
};

export type InboxUser = {
	data: {
		id: string;
		username: string;
		displayName: string | null;
		profileImageUrl: string | null;
		isVerified?: boolean;
		followers?: number;
	};
	success: boolean;
	error?: string;
} | null;

export type InstagramAnalyticsInput = {
	channelId: string;
	metric: ("accounts_engaged" | "comments" | "engaged_audience_demographics" | "follower_demographics" | "follows_and_unfollows" | "likes" | "profile_links_taps" | "reach" | "replies" | "saved" | "shares" | "total_interactions" | "views" | Array<"accounts_engaged" | "comments" | "engaged_audience_demographics" | "follower_demographics" | "follows_and_unfollows" | "likes" | "profile_links_taps" | "reach" | "replies" | "saved" | "shares" | "total_interactions" | "views">);
	period?: "day" | "lifetime";
	timeframe?: "last_14_days" | "last_30_days" | "last_90_days" | "prev_month" | "this_month" | "this_week";
	breakdown?: ("action_type" | "follow_type" | "media_product_type" | "contact_button_type" | "age" | "city" | "country" | "gender" | Array<"action_type" | "follow_type" | "media_product_type" | "contact_button_type" | "age" | "city" | "country" | "gender">);
	metricType?: "time_series" | "total_value";
	since?: number;
	until?: number;
};

export type InstagramAnalyticsMetricBucket = {
	name: string;
	period?: string;
	title?: string;
	description?: string;
	total_value?: {
		value?: number;
		breakdowns?: Array<{
			dimension_keys: Array<string>;
			results: Array<{
				dimension_values: Array<string>;
				value: number;
				end_time?: string;
			}>;
		}>;
	};
	values?: Array<{
		value: number;
		end_time?: string;
	}>;
	id?: string;
};

export type InstagramBaseInput = {
	channelId: string;
};

export type InstagramComment = {
	id: string;
	from?: {
		id: string;
		username: string;
	};
	hidden?: boolean;
	like_count?: number;
	legacy_instagram_comment_id?: string;
	media?: {
		id: string;
		media_product_type?: string;
	};
	parent_id?: string;
	replies?: {
		data: Array<InstagramComment>;
	};
	text?: string;
	timestamp?: string;
	user?: string;
	username?: string;
} | null;

export type InstagramCommentLookupInput = {
	channelId: string;
	commentId: string;
	fields?: Array<string>;
};

export type InstagramConversation = {
	id: string;
	updated_time?: string;
	is_owner?: boolean;
};

export type InstagramConversationsResponse = {
	data: Array<InstagramConversation>;
	paging?: {
		cursors?: {
			before?: string;
			after?: string;
		};
		next?: string;
		previous?: string;
	};
	success?: boolean;
} | null;

export type InstagramCreateCommentInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
	isReply?: boolean;
};

export type InstagramDeleteCommentInput = {
	channelId: string;
	externalCommentId: string;
};

export type InstagramGetPostInput = {
	channelId: string;
	postId: string;
};

export type InstagramGetPostMetricsInput = {
	clientDetails: {
		userToken: string;
		userId: string;
		version?: string;
	};
	type: "Photo" | "Video" | "Story";
	postId: string;
};

export type InstagramHideCommentInput = {
	channelId: string;
	externalCommentId: string;
	hide?: boolean;
};

export type InstagramListConversationsInput = {
	channelId: string;
	fields?: Array<"id" | "updated_time" | "is_owner" | "messages" | "participants">;
	limit?: number;
};

export type InstagramListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type InstagramMe = {
	id: string;
	username: string;
	name?: string;
	profile_picture_url?: string;
	followers_count: number;
	follows_count: number;
	media_count: number;
	biography?: string;
	legacy_instagram_user_id?: string;
};

export type InstagramMeResponse = {
	data: InstagramMe;
	success: boolean;
} | null;

export type InstagramMediaLookupInput = {
	channelId: string;
	postId: string;
	fields?: Array<string>;
	edges?: Array<string>;
};

export type InstagramMediaResponse = {
	id: string;
	media_type?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
	media_url?: string;
	cover_url?: string;
	thumbnail_url?: string;
	permalink?: string;
	caption?: string;
	media_product_type?: "FEED" | "REELS" | "STORY";
	timestamp?: string;
	username?: string;
	is_comment_enabled?: boolean;
	is_shared_to_feed?: boolean;
	like_count?: number;
	comments_count?: number;
	children?: {
		data: Array<{
			id: string;
			media_type?: "IMAGE" | "VIDEO";
			media_url?: string;
			thumbnail_url?: string;
			timestamp?: string;
			[key: string]: unknown;
		}>;
	};
	owner?: {
		id: string;
	};
	copyright_check_information?: {
		status: "completed" | "error" | "in_progress" | "not_started";
		matches_found?: boolean;
	};
	[key: string]: unknown;
} | null;

export type InstagramMessageSummary = {
	id: string;
	created_time: string;
};

export type InstagramMessagesInput = {
	channelId: string;
	chatId: string;
};

export type InstagramMessagesResponse = {
	messages: {
		data: Array<InstagramMessageSummary>;
	};
	id: string;
} | null;

export type InstagramPostAnalyticsInput = {
	channelId: string;
	postId: string;
	type: "post" | "reel" | "story";
};

export type InstagramPostAnalyticsResponse = {
	success: boolean;
	data: InstagramPostAnalyticsResponsePayload;
};

export type InstagramPostAnalyticsResponsePayload = {
	data: Array<InstagramAnalyticsMetricBucket>;
	paging?: {
		previous?: string;
		next?: string;
	};
	warnings: Array<string>;
	metadata: {
		mediaId: string;
		period: string;
		totalMetrics: number;
		availableMetrics: Array<string>;
		deprecatedMetrics: Array<string>;
	};
} | null;

export type InstagramPostCommentCreateResponse = {
	success: boolean;
	data: {
		id: string;
	} | null;
};

export type InstagramPostCommentDeleteResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type InstagramPostCommentGetResponse = {
	success: boolean;
	data: InstagramComment;
};

export type InstagramPostCommentHideResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type InstagramPostCommentRepliesResponse = {
	success: boolean;
	data: Array<InstagramComment> | null;
};

export type InstagramPostGetResponse = {
	success: boolean;
	data: InstagramPostOverview;
};

export type InstagramPostListResponse = {
	success: boolean;
	data: InstagramPostsListResponse;
};

export type InstagramPostMediaGetResponse = {
	success: boolean;
	data: InstagramMediaResponse;
};

export type InstagramPostMetricsGetResponse = {
	success: boolean;
	data: Record<string, unknown> | null;
};

export type InstagramPostOverview = {
	username: string;
	mediaProductType: "FEED" | "REELS" | "STORY";
	mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
	caption?: string;
	created: string;
	mediaUrls: Array<{
		mediaUrl: string;
	}>;
	likeCount?: number;
	commentsCount?: number;
	reachCount?: number;
	viewsCount?: number;
	savedCount?: number;
	sharesCount?: number;
	engagementCount?: number;
	playsCount?: number;
	clipsReplaysCount?: number;
	igReelsAggregatedAllPlaysCount?: number;
	igReelsAvgWatchTimeCount?: number;
	igReelsVideoViewTotalTimeCount?: number;
	repliesCount?: number;
	navigationCount?: number;
	tapBackCount?: number;
	tapExitCount?: number;
	tapForwardCount?: number;
	swipeForwardCount?: number;
	profileActivityCount?: number;
	profileVisitsCount?: number;
	followsCount?: number;
	notEnoughViews?: boolean;
} | null;

export type InstagramPostPublishingLimitResponse = {
	success: boolean;
	data: InstagramPublishingLimit;
};

export type InstagramPostSummary = {
	id: string;
	platform?: string;
	text?: string;
	mediaUrls?: Array<string>;
	url?: string;
	createdAt?: string;
	stats?: {
		likes?: number;
		comments?: number;
	};
	raw?: unknown;
	[key: string]: unknown;
};

export type InstagramPostsListResponse = {
	posts: Array<InstagramPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	raw?: unknown;
} | null;

export type InstagramPublishingLimit = Array<{
	quota_usage: number;
	config?: {
		quota_total: number;
		quota_duration: number;
	};
}> | null;

export type InstagramSendMessageInput = {
	channelId: string;
	chatId: string;
	messageData: (CreateMessage & unknown);
};

export type InstagramSendMessageResponse = {
	recipient_id: string;
	message_id: string;
	message_ids?: Array<string>;
} | null;

export type InstagramUserAnalyticsContentResponse = {
	success: boolean;
	data: Array<InstagramAnalyticsMetricBucket> | null;
};

export type InstagramUserAnalyticsFollowerGrowthResponse = {
	success: boolean;
	data: Array<InstagramAnalyticsMetricBucket> | null;
};

export type InstagramUserAnalyticsProfileActivityResponse = {
	success: boolean;
	data: Array<InstagramAnalyticsMetricBucket> | null;
};

export type InstagramUserAnalyticsResponse = {
	success: boolean;
	data: Array<InstagramAnalyticsMetricBucket> | null;
};

export type InstagramUserConversationsResponse = {
	success: boolean;
	data: InstagramConversationsResponse;
};

export type InstagramUserGetMeResponse = {
	success: boolean;
	data: (InstagramMe & Record<string, unknown> | null);
};

export type InstagramUserMessageSendResponse = {
	success: boolean;
	data: InstagramSendMessageResponse;
};

export type InstagramUserMessagesResponse = {
	success: boolean;
	data: InstagramMessagesResponse;
};

export type LikeItem = {
	inboxItemId?: string;
	externalCommentId?: string;
	externalPostId?: string;
	commentId?: string | null;
	syncToPlatform?: boolean;
};

export type LinkedinBaseInput = {
	channelId: string;
};

export type LinkedinBatchMediaResponse = {
	results: Record<string, LinkedinMediaStatusResponse>;
	statuses: Record<string, number>;
	errors: Record<string, unknown>;
};

export type LinkedinBatchOrganizationsResponse = {
	results: Record<string, LinkedinOrganization>;
	statuses: Record<string, number>;
	errors: Record<string, {
		message: string;
		status: number;
	}>;
} | null;

export type LinkedinBatchPostsResponse = {
	results: Record<string, LinkedinPostResponse>;
	statuses: Record<string, number>;
	errors: Record<string, unknown>;
} | null;

export type LinkedinBatchVideoResponse = {
	results: Record<string, LinkedinMediaVideoStatusResponse>;
	statuses: Record<string, number>;
	errors: Record<string, unknown>;
};

export type LinkedinComment = {
	actor: string;
	agent?: string;
	commentUrn: string;
	created?: {
		time?: number;
	};
	id: string;
	lastModified?: {
		time?: number;
	};
	likesSummary?: unknown;
	commentsSummary?: unknown;
	parentComment?: string;
	message?: {
		attributes?: Array<unknown>;
		text?: string;
	};
	content?: Array<unknown>;
	object?: string;
	[key: string]: unknown;
};

export type LinkedinCommentRepliesInput = {
	channelId: string;
	commentUrn: string;
	start?: number;
	count?: number;
};

export type LinkedinCommentsLookupInput = {
	channelId: string;
	targetUrn: string;
	commentId?: string;
	start?: number;
	count?: number;
};

export type LinkedinCommentsResponse = {
	elements: Array<LinkedinComment>;
	paging?: {
		count: number;
		start: number;
		links?: Array<{
			rel: string;
			href: string;
		}>;
	};
};

export type LinkedinCreateCommentInput = {
	channelId: string;
	externalPostId: string;
	externalCommentId?: string;
	messageData: (CreateComment & unknown);
};

export type LinkedinCreatedComment = {
	actor?: string;
	agent?: string;
	commentUrn?: string;
	created?: {
		time?: number;
	};
	id: string;
	lastModified?: {
		time?: number;
	};
	likesSummary?: unknown;
	commentsSummary?: unknown;
	parentComment?: string;
	message?: {
		attributes?: Array<unknown>;
		text?: string;
	};
	content?: Array<unknown>;
	object?: string;
	[key: string]: unknown;
} | null;

export type LinkedinDeleteCommentInput = {
	channelId: string;
	externalCommentId: string;
	externalPostId: string;
};

export type LinkedinDeletePostsInput = {
	channelId: string;
	postIds: Array<string>;
};

export type LinkedinFindOrganizationsResponse = {
	elements: Array<LinkedinOrganization>;
	paging: {
		start: number;
		count: number;
		links?: Array<{
			rel: string;
			href: string;
		}>;
	};
} | null;

export type LinkedinGetMeInput = {
	id: string;
};

export type LinkedinGetPostsInput = {
	channelId: string;
	postId: Array<string>;
	enrichMedia?: boolean;
};

export type LinkedinListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type LinkedinMediaGetResponse = {
	success: boolean;
	data: (LinkedinBatchMediaResponse | LinkedinBatchVideoResponse | null);
};

export type LinkedinMediaLookupInput = {
	channelId: string;
	type: "image" | "video" | "document";
	ids: Array<string>;
};

export type LinkedinMediaStatusResponse = {
	status?: string;
	duration?: number;
	aspectRatioWidth?: number;
	aspectRatioHeight?: number;
	[key: string]: unknown;
};

export type LinkedinMediaVideoStatusResponse = {
	status?: "PROCESSING" | "PROCESSING_FAILED" | "AVAILABLE" | "WAITING_UPLOAD";
	duration?: number;
	aspectRatioWidth?: number;
	aspectRatioHeight?: number;
	[key: string]: unknown;
};

export type LinkedinOrganization = {
	id?: string;
	urn?: string;
	localizedName?: string;
	name?: string;
	vanityName?: string;
	logo?: unknown;
	website?: string;
	industry?: string;
	description?: string;
	followerCount?: number;
	employeeCount?: unknown;
	foundedOn?: unknown;
	organizationType?: string;
	specialities?: Array<string>;
	[key: string]: unknown;
};

export type LinkedinOrganizationByParentInput = {
	channelId: string;
	parentUrn: string;
};

export type LinkedinOrganizationByVanityInput = {
	channelId: string;
	vanityName: string;
};

export type LinkedinOrganizationFindParentResponse = {
	success: boolean;
	data: LinkedinFindOrganizationsResponse;
};

export type LinkedinOrganizationFindResponse = {
	success: boolean;
	data: LinkedinFindOrganizationsResponse;
};

export type LinkedinOrganizationFollowerCountInput = {
	channelId: string;
	organizationUrn: string;
};

export type LinkedinOrganizationFollowersCountResponse = {
	success: boolean;
	data: number | null;
};

export type LinkedinOrganizationGetResponse = {
	success: boolean;
	data: LinkedinBatchOrganizationsResponse;
};

export type LinkedinOrganizationRoleRequestInput = (LinkedinBaseInput & {
	role: "DIRECT_SPONSORED_CONTENT_POSTER";
	state: "REQUESTED";
	organization: string;
	roleAssignee: string;
});

export type LinkedinOrganizationRoleRequestResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type LinkedinOrganizationsLookupInput = {
	channelId: string;
	organizationIds: Array<string>;
};

export type LinkedinPostCommentCreateResponse = {
	success: boolean;
	data: LinkedinCreatedComment;
};

export type LinkedinPostCommentDeleteResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type LinkedinPostCommentGetResponse = {
	success: boolean;
	data: (LinkedinComment | LinkedinCommentsResponse | null);
};

export type LinkedinPostCommentRepliesResponse = {
	success: boolean;
	data: (LinkedinCommentsResponse & Record<string, unknown> | null);
};

export type LinkedinPostCommentUpdateResponse = {
	success: boolean;
	data: (LinkedinComment & Record<string, unknown> | null);
};

export type LinkedinPostDeleteResponse = {
	success: boolean;
	data: Array<null> | null;
};

export type LinkedinPostGetResponse = {
	success: boolean;
	data: LinkedinBatchPostsResponse;
};

export type LinkedinPostListResponse = {
	success: boolean;
	data: LinkedinPostsListResponse;
};

export type LinkedinPostOverviewInput = {
	channelId: string;
	postUrn: string;
	urn?: string;
	preferLifetime?: boolean;
};

export type LinkedinPostOverviewResponse = {
	success: boolean;
	data: LinkedinPostOverviewResponsePayload;
};

export type LinkedinPostOverviewResponsePayload = {
	partial?: boolean;
	videoViews?: number;
	uniqueImpressionsCount?: number;
	reactions?: Record<string, number>;
	totalFirstLevelComments?: number;
	share?: string;
	impressionCount?: number;
	impressionCountAll?: number;
	clickCount?: number;
	likeCount?: number;
	commentCount?: number;
	shareCount?: number;
	engagement?: number;
	[key: string]: unknown;
} | null;

export type LinkedinPostReshareResponse = {
	success: boolean;
	data: string | null;
};

export type LinkedinPostResponse = {
	id: string;
	author: string;
	commentary: string;
	visibility?: string;
	lifecycleState?: string;
	isReshareDisabledByAuthor?: boolean;
	createdAt: number;
	lastModifiedAt: number;
	publishedAt?: number;
	content?: {
		article?: unknown;
		multiImage?: unknown;
		ugcPostImage?: unknown;
		[key: string]: unknown;
	};
	contentLandingPage?: string;
	reshareContext?: unknown;
	adContext?: unknown;
	[key: string]: unknown;
};

export type LinkedinPostSummary = {
	id: string;
	platform?: string;
	text?: string;
	mediaUrls?: Array<string>;
	url?: string;
	timestamp?: number;
	raw?: unknown;
	[key: string]: unknown;
};

export type LinkedinPostUpdateResponse = {
	success: boolean;
	data: {
		success: boolean;
	} | null;
};

export type LinkedinPostsListResponse = {
	posts: Array<LinkedinPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	totalKnown?: boolean;
	raw?: unknown;
} | null;

export type LinkedinProfile = {
	firstName?: {
		localized: Record<string, string>;
		preferredLocale: {
			country: string;
			language: string;
		};
	};
	lastName?: {
		localized: Record<string, string>;
		preferredLocale: {
			country: string;
			language: string;
		};
	};
	headline?: {
		localized: Record<string, string>;
	};
	profilePicture?: {
		displayImage?: string;
		displayImageUrn?: string;
	};
	sub?: string;
	name?: string;
	locale?: {
		country?: string;
		language?: string;
	};
	email?: string;
	email_verified?: boolean;
	[key: string]: unknown;
} | null;

export type LinkedinProfileOverview = {
	partial?: boolean;
	followersCount?: number;
	followerGains?: {
		organicFollowerGain: number;
		paidFollowerGain: number;
	};
	clickCount?: number;
	commentCount?: number;
	engagement?: number;
	impressionCount?: number;
	likeCount?: number;
	shareCount?: number;
	followers?: {
		organicFollowerCount?: number;
		paidFollowerCount?: number;
		totalFollowerCount?: number;
	};
	views?: Record<string, number>;
	uniqueImpressionsCount?: number;
	[key: string]: unknown;
} | null;

export type LinkedinResharePostInput = {
	channelId: string;
	authorUrn?: string;
	parentPostUrn: string;
	commentary?: string;
};

export type LinkedinUpdateCommentInput = {
	channelId: string;
	targetUrn: string;
	commentId: string;
	text: string;
	actor?: string;
};

export type LinkedinUpdatePostInput = {
	channelId: string;
	postUrn: string;
	commentary?: string;
	contentCallToActionLabel?: string;
	contentLandingPage?: string;
};

export type LinkedinUserGetMeResponse = {
	success: boolean;
	data: LinkedinProfile;
};

export type LinkedinUserOverviewInput = {
	channelId: string;
	identifier?: string;
};

export type LinkedinUserOverviewResponse = {
	success: boolean;
	data: LinkedinProfileOverview;
};

export type ListPostsQuery = {
	ids?: Array<string>;
	statuses?: Array<"PENDING" | "PROCESSING" | "SCHEDULED" | "FAILED" | "PUBLISHED" | "CANCELED" | "DRAFT" | "REJECTED">;
	phase?: "retry_scheduled" | "delayed" | "verifying" | "failed" | "published" | "scheduled" | "preparing_media" | "publishing" | "queued" | "awaiting_approval" | "handed_off" | "draft" | "rejected" | "canceled";
	updatedSince?: string | null;
	from?: string | null;
	to?: string | null;
	start?: string;
	end?: string;
	limit?: number;
	cursor?: string;
};

export type ListeningAnalyticsBreakdowns = {
	total: number;
	platforms: Array<{
		platform: string;
		count: number;
		percentage: number;
	}>;
	sentiments: Array<{
		key: string;
		label: string;
		count: number;
		percentage: number;
	}>;
	intents: Array<{
		id: string;
		name: string;
		slug: string;
		count: number;
		percentage: number;
	}>;
};

export type ListeningAnalyticsOverview = {
	totalMentions: number;
	mentionsDelta: number;
	positivePercent: number;
	neutralPercent: number;
	negativePercent: number;
	positiveCount: number;
	neutralCount: number;
	negativeCount: number;
	mixedCount: number;
	topPlatform: string | null;
	topIntent: string | null;
	activeKeywordsCount: number;
};

export type ListeningAnalyticsResponse = {
	success: boolean;
	data: {
		days: number;
		overview: ListeningAnalyticsOverview;
		breakdowns: ListeningAnalyticsBreakdowns;
		timeSeries?: Array<ListeningAnalyticsTimeSeriesPoint>;
	};
};

export type ListeningAnalyticsTimeSeriesPoint = {
	date: string;
	label: string;
	mentions: number;
	priorMentions: number;
	[key: string]: unknown;
};

export type ListeningKeyword = {
	id: string;
	organizationId: string;
	name: string;
	query: string;
	negativeKeywords: Array<string>;
	platforms: Array<"TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK">;
	languages: Array<string>;
	isActive: boolean;
	color: string | null;
	eventsCount: number;
	lastEventAt: string | null;
	createdAt: (string | string);
	updatedAt: (string | string);
};

export type ListeningKeywordDeleteResponse = {
	success: boolean;
	message?: string;
	data?: {
		success: boolean;
		id: string;
	};
};

export type ListeningKeywordListResponse = {
	success: boolean;
	data: Array<ListeningKeyword>;
};

export type ListeningKeywordSingleResponse = {
	success: boolean;
	data: (ListeningKeyword & unknown);
};

export type MarkAsRead = {
	inboxItemId: string;
	type: "MESSAGE" | "COMMENT" | "MENTION" | "REVIEW" | "KEYWORD";
	read?: boolean;
};

export type MastodonAccount = {
	id: string;
	username: string;
	acct: string;
	display_name: string;
	locked: boolean;
	bot: boolean;
	created_at: string;
	note: string;
	url: string;
	avatar: string;
	avatar_static: string;
	header: string;
	header_static: string;
	followers_count: number;
	following_count: number;
	statuses_count: number;
	last_status_at: string | null;
	emojis?: Array<unknown>;
	fields?: Array<{
		name: string;
		value: string;
		verified_at: string | null;
	}>;
	[key: string]: unknown;
};

export type MastodonBaseInput = {
	channelId: string;
	instanceUrl?: string;
};

export type MastodonContext = {
	ancestors: Array<MastodonStatus>;
	descendants: Array<MastodonStatus>;
};

export type MastodonConversation = {
	id: string;
	unread: boolean;
	accounts: Array<MastodonAccount>;
	last_status: (MastodonStatus & Record<string, unknown> | null);
};

export type MastodonConversationDeleteResponse = {
	data: null;
	success: true;
};

export type MastodonConversationFindByStatusResponse = {
	conversationId: string | null;
	conversation: (MastodonConversation & Record<string, unknown> | null);
	success: true;
};

export type MastodonConversationListResponse = {
	data: Array<MastodonConversation>;
	success: true;
};

export type MastodonConversationReadResponse = {
	data: MastodonConversation;
	success: true;
};

export type MastodonCreateCommentInput = {
	channelId: string;
	instanceUrl?: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
};

export type MastodonMediaAttachment = {
	id: string;
	type: "image" | "video" | "gifv" | "audio" | "unknown";
	url: string | null;
	preview_url: string | null;
	remote_url: string | null;
	text_url?: string | null;
	meta?: {
		original?: {
			width?: number;
			height?: number;
			size?: string;
			aspect?: number;
			duration?: number;
			bitrate?: number;
		};
		small?: {
			width?: number;
			height?: number;
			size?: string;
			aspect?: number;
		};
		focus?: {
			x: number;
			y: number;
		};
		[key: string]: unknown;
	} | null;
	description: string | null;
	blurhash: string | null;
	[key: string]: unknown;
};

export type MastodonMediaGetResponse = {
	data: MastodonMediaAttachment;
	pending?: true;
	success: true;
};

export type MastodonMediaUpdateResponse = {
	data: MastodonMediaAttachment;
	pending?: true;
	success: true;
};

export type MastodonPoll = {
	id: string;
	expires_at: string | null;
	expired: boolean;
	multiple: boolean;
	votes_count: number;
	voters_count: number | null;
	options: Array<{
		title: string;
		votes_count: number | null;
	}>;
	voted?: boolean;
	own_votes?: Array<number>;
	emojis?: Array<unknown>;
};

export type MastodonPollGetResponse = {
	data: MastodonPoll;
	success: true;
};

export type MastodonPollVoteResponse = {
	data: MastodonPoll;
	success: true;
};

export type MastodonPostBookmarkResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostCommentCreateResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostCommentDeleteResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostCommentGetResponse = {
	data: MastodonContext;
	success: true;
};

export type MastodonPostDeleteResponse = {
	success: true;
	data: Array<{
		data: MastodonStatus;
		success: true;
	}>;
};

export type MastodonPostGetResponse = {
	partial?: true;
	warnings?: Array<{
		index: number;
		id: string;
		code: string;
		providerStatus?: number;
		retryAfterSeconds?: number;
	}>;
	data: Array<MastodonStatus>;
	success: true;
};

export type MastodonPostLikeResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostListResponse = {
	data: MastodonPostsListResponse;
	status: 200;
	success: true;
};

export type MastodonPostMuteResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostPinResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostReblogResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostSummary = {
	id: string;
	platform: "mastodon";
	text: string;
	mediaUrls: Array<string>;
	url: string | null;
	createdAt: string;
	stats: {
		likes: number;
		comments: number;
		shares: number;
	};
	raw: MastodonStatus;
	[key: string]: unknown;
};

export type MastodonPostUnbookmarkResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostUnlikeResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostUnmuteResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostUnpinResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostUnreblogResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostUpdateResponse = {
	data: MastodonStatus;
	success: true;
};

export type MastodonPostsListResponse = {
	posts: Array<MastodonPostSummary>;
	nextCursor?: string;
	hasMore: boolean;
	total: number;
	raw: Array<MastodonStatus>;
};

export type MastodonRelationship = {
	id: string;
	following: boolean;
	showing_reblogs: boolean;
	notifying: boolean;
	languages?: Array<string> | null;
	followed_by: boolean;
	blocking: boolean;
	blocked_by: boolean;
	muting: boolean;
	muting_notifications: boolean;
	requested: boolean;
	domain_blocking: boolean;
	endorsed: boolean;
	note: string;
};

export type MastodonSearchResponse = {
	data: MastodonSearchResult;
	success: true;
};

export type MastodonSearchResult = {
	accounts: Array<MastodonAccount>;
	statuses: Array<MastodonStatus>;
	hashtags: Array<{
		name: string;
		url: string;
	}>;
};

export type MastodonStatus = {
	id: string;
	created_at: string;
	in_reply_to_id: string | null;
	in_reply_to_account_id: string | null;
	sensitive: boolean;
	spoiler_text: string;
	visibility: "public" | "unlisted" | "private" | "direct";
	language: string | null;
	uri: string;
	url: string | null;
	replies_count: number;
	reblogs_count: number;
	favourites_count: number;
	edited_at: string | null;
	favourited?: boolean;
	reblogged?: boolean;
	muted?: boolean;
	bookmarked?: boolean;
	pinned?: boolean;
	content: string;
	reblog: (MastodonStatus | null);
	account: MastodonAccount;
	media_attachments: Array<MastodonMediaAttachment>;
	mentions?: Array<{
		id: string;
		username: string;
		url: string;
		acct: string;
	}>;
	tags?: Array<{
		name: string;
		url: string;
	}>;
	emojis?: Array<unknown>;
	card?: unknown;
	poll: (MastodonPoll | null);
	quote?: (MastodonStatus | null);
	[key: string]: unknown;
};

export type MastodonUpdateProfileInput = (MastodonBaseInput & {
	display_name?: string;
	note?: string;
	locked?: boolean;
	bot?: boolean;
	fields_attributes?: Record<string, {
		name: string;
		value: string;
	}>;
});

export type MastodonUserBlockResponse = {
	data: MastodonRelationship;
	success: true;
};

export type MastodonUserFollowResponse = {
	data: MastodonRelationship;
	success: true;
};

export type MastodonUserGetMeResponse = {
	data: MastodonAccount;
	success: true;
};

export type MastodonUserGetResponse = {
	data: MastodonAccount;
	success: true;
};

export type MastodonUserMessageSendResponse = {
	data: MastodonStatus;
	conversationId?: string;
	conversation?: (MastodonConversation & Record<string, unknown> | null);
	localSuccess?: false;
	warnings?: Array<{
		code: string;
	}>;
	success: true;
};

export type MastodonUserMuteResponse = {
	data: MastodonRelationship;
	success: true;
};

export type MastodonUserRelationshipsResponse = {
	partial?: true;
	warnings?: Array<{
		index: number;
		id: string;
		code: string;
		providerStatus?: number;
		retryAfterSeconds?: number;
	}>;
	data: Array<MastodonRelationship>;
	success: true;
};

export type MastodonUserStatusesResponse = {
	data: Array<MastodonStatus>;
	success: true;
};

export type MastodonUserUnblockResponse = {
	data: MastodonRelationship;
	success: true;
};

export type MastodonUserUnfollowResponse = {
	data: MastodonRelationship;
	success: true;
};

export type MastodonUserUnmuteResponse = {
	data: MastodonRelationship;
	success: true;
};

export type MastodonUserUpdateResponse = {
	data: MastodonAccount;
	success: true;
};

export type MediaFinalizeItem = {
	id: string;
	exists: boolean;
	status: "LIVE" | "PROCESSING" | "NOT_FOUND" | "FAILED";
	stats: MediaProbeStats;
};

export type MediaFinalizeResponse = {
	success: boolean;
	missingIds?: Array<string>;
	data: Array<MediaFinalizeItem>;
	error?: string;
};

export type MediaLibraryPage = {
	success: true;
	data: Array<{
		id: string;
		filename: string;
		mime: string | null;
		bytes: number;
		fileType: "image" | "video" | "audio" | "document" | "archive" | "other";
		status: "LIVE";
		altText: string | null;
		isNsfw: boolean;
		createdAt: string;
	}>;
	nextCursor: string | null;
};

export type MediaProbeStats = {
	size: number;
	format: string;
	mime_type: string;
	media_type: "image" | "video" | "audio" | "pdf" | "unknown";
	width?: number;
	height?: number;
	aspect_ratio?: string;
	duration?: number;
} | null;

export type MediaStatusResponse = {
	status: "PENDING" | "PROCESSING" | "LIVE" | "FAILED";
	reason?: string;
};

export type MediaVaultAlbumResponse = {
	albumMedia: Array<{
		id: string;
		mediaId: string;
		mediaType: number;
		albumId: string;
		accountId: string;
		createdAt: number;
		customFilename: string;
	}>;
	media: Array<{
		id: string;
		type: number;
		status: number;
		accountId: string;
		mimetype: string;
		flags: number;
		filename: string;
		location: string;
		width: number;
		height: number;
		metadata: string;
		updatedAt: number;
		createdAt: number;
		variants: Array<{
			id: string;
			type: number;
			status: number;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		}>;
		variantHash: Record<string, unknown>;
		locations: Array<{
			locationId: string;
			location: string;
		}>;
	}>;
} | null;

export type MediaVaultResponse = {
	albums: Array<{
		id: string;
		accountId: string;
		pos: number;
		title: string | null;
		description: string | null;
		type: number;
		status: number;
		itemCount: number;
		lastItemId: string | null;
		version: number;
		createdAt: number;
	}>;
	aggregationData: {
		media: Array<{
			id: string;
			type: number;
			status: number;
			accountId: string;
			mimetype: string;
			flags: number;
			filename: string;
			location: string;
			width: number;
			height: number;
			metadata: string;
			updatedAt: number;
			createdAt: number;
			variants: Array<{
				id: string;
				type: number;
				status: number;
				mimetype: string;
				flags: number;
				filename: string;
				location: string;
				width: number;
				height: number;
				metadata: string;
				updatedAt: number;
				locations: Array<{
					locationId: string;
					location: string;
				}>;
			}>;
			variantHash: Record<string, unknown>;
			locations: Array<{
				locationId: string;
				location: string;
			}>;
		}>;
	};
} | null;

export type MoveToDraft = {
	confirmedNotPublished?: boolean;
	expectedRevision?: number;
	postId: string;
	isMultiPost?: boolean;
	clientTxId?: string;
};

export type OnlyfansBaseInput = {
	channelId: string;
};

export type OnlyfansChatMessagesResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansChatUsersResponse = {
	success: boolean;
	error?: string;
	data: {
		list: Array<{
			id: number;
			_view: string;
		}>;
		hasMore: boolean;
		nextOffset: number;
		total: number;
	} | null;
};

export type OnlyfansChatsResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansEditPostData = {
	preview?: Array<unknown>;
	rfTag?: Array<unknown>;
	rfGuest?: Array<unknown>;
	rfPartner?: Array<unknown>;
	text?: string;
	isScheduled?: number;
	scheduledDate?: string;
	expireDays?: number;
	votingOptions?: Array<string>;
	votingType?: number;
	votingDue?: number;
	votingCorrectIndex?: number;
	lockedText?: boolean;
	price?: number;
};

export type OnlyfansFanAddToListResponse = {
	success: true;
	status?: number;
	[key: string]: unknown;
};

export type OnlyfansFanRemoveFromListResponse = {
	success: true;
	status?: number;
	[key: string]: unknown;
};

export type OnlyfansFanUpdateResponse = {
	id: (number | string);
	success: true;
	[key: string]: unknown;
};

export type OnlyfansFansBlockResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansFansBlockedResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansFansRestrictResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansFansRestrictedResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansGetUserInboxInput = {
	channelId: string;
};

export type OnlyfansListUsersResponse = {
	success: boolean;
	error?: string;
	data: Record<string, {
		view: string;
		avatar: string | null;
		avatarThumbs: {
			c50: string;
			c144: string;
		} | null;
		id: number;
		name: string;
		username: string;
		canLookStory?: boolean;
		hasNotViewedStory?: boolean;
		hasStories?: boolean;
		hasStream?: boolean;
		isVerified: boolean;
		canCommentStory?: boolean;
		canEarn?: boolean;
		canPayInternal?: boolean;
		isPerformer?: boolean;
		isRealPerformer?: boolean;
		canTrialSend?: boolean;
		isBlocked?: boolean;
		isRestricted?: boolean;
		displayName?: string;
		subscribedOn?: boolean | null;
		subscribedOnExpiredNow?: boolean;
	}> | null;
	nextOffset?: number | null;
};

export type OnlyfansListsResponse = {
	success: boolean;
	error?: string;
	data: {
		list: Array<{
			id: string;
			type: string;
			name: string;
			usersCount: number;
			users: Array<{
				id: number;
				_view: string;
			}>;
		}>;
		hasMore: boolean;
		order: string;
		sort: string;
	} | null;
};

export type OnlyfansMeResponse = {
	success: boolean;
	error?: string;
	data: {
		id: number;
		name: string;
		username: string;
		avatar?: string;
		subscribersCount?: number;
		[key: string]: unknown;
	} | null;
};

export type OnlyfansMediaGetResponse = {
	success: true;
	data: Array<{
		status: number;
		data: {
			id: (number | string);
			[key: string]: unknown;
		};
		[key: string]: unknown;
	}>;
};

export type OnlyfansMessageSendResponse = {
	success: true;
	status: number;
	data: {
		id: (number | string);
		[key: string]: unknown;
	};
	[key: string]: unknown;
};

export type OnlyfansMessageStatsResponse = {
	success: true;
	status: number;
	data: {
		id: (number | string);
		[key: string]: unknown;
	};
	[key: string]: unknown;
};

export type OnlyfansPostDeleteResponse = {
	success: true;
	status?: number;
	[key: string]: unknown;
};

export type OnlyfansPostResponse = {
	id: (number | string);
	success: true;
	[key: string]: unknown;
};

export type OnlyfansPostUpdateResponse = {
	id: (number | string);
	success: true;
	[key: string]: unknown;
};

export type OnlyfansSubscribersCount = {
	subscribersCount?: number;
	[key: string]: unknown;
};

export type OnlyfansSubscribersCountResponse = (OnlyfansSubscribersCount & {
	success: true;
	subscribers?: Record<string, unknown>;
	subscriptions?: Record<string, unknown>;
	[key: string]: unknown;
});

export type OnlyfansSubscriptionsListResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansUserInboxResponse = {
	success: true;
	list: Array<unknown>;
	hasMore?: boolean;
	[key: string]: unknown;
};

export type OnlyfansVaultAlbumResponse = {
	success: boolean;
	error?: string;
	data: {
		list: Array<{
			id: number;
			type: "photo" | "video" | "audio" | "gif";
			convertedToVideo?: boolean;
			canView?: boolean;
			hasError?: boolean;
			createdAt?: string;
			isReady?: boolean;
			counters?: {
				likesCount: number;
				tipsSumm: number;
			};
			files: {
				full?: {
					url: string;
					width: number;
					height: number;
					size: number;
					sources: Array<unknown>;
				};
				thumb?: {
					url: string;
					width: number;
					height: number;
					size: number;
				};
				preview?: {
					url: string;
					width: number;
					height: number;
					size: number;
				};
				squarePreview?: {
					url: string;
					width: number;
					height: number;
					size: number;
				};
			};
			duration?: number;
			hasPosts?: boolean;
			listStates?: Array<{
				id: number;
				type: string;
				name: string;
				hasMedia: boolean;
				canAddMedia: boolean;
			}>;
			hasCustomPreview?: boolean;
			videoSources?: {
				"240"?: unknown;
				"720"?: unknown;
			};
		}>;
		hasMore: boolean;
	} | null;
};

export type OnlyfansVaultResponse = {
	success: boolean;
	error?: string;
	data: Array<{
		channelId: string;
		vault: {
			list: Array<{
				id: (number | string);
				type: string;
				name: string;
				hasMedia: boolean;
				canUpdate: boolean;
				canDelete: boolean;
				videosCount: number;
				photosCount: number;
				gifsCount: number;
				audiosCount: number;
				medias: Array<{
					type: string;
					url: string;
				}>;
			}>;
			all: {
				videosCount: number;
				photosCount: number;
				gifsCount: number;
				audiosCount: number;
				medias: Array<{
					type: string;
					url: string;
				}>;
			};
			hasMore: boolean;
			canCreateVaultLists: boolean;
			order: string;
			sort: string;
		} | null;
	}> | null;
};

export type OtherPlatformSettings = {
	poll?: {
		options: Array<{
			value: string;
			votes?: number;
		}>;
		duration: {
			days: number;
			hours: number;
			minutes: number;
		};
		isQuiz?: boolean | null;
		correctIndex?: number | null;
		status?: "ongoing" | "closed";
	} | null;
	TWITTER?: {
		communityId?: string;
		paidPartnership?: boolean;
		madeWithAi?: boolean;
		audienceSettings?: "public" | "subscribers" | "community";
		replySettings?: "everyone" | "peopleYouFollow" | "onlyYourSubscribers" | "onlyPeopleYouMention";
	};
	REDDIT?: {
		subreddit?: string;
		subreddits?: Array<SubredditConfig>;
		subredditType?: string;
		spoiler?: boolean;
		postWithRedgifsLink?: boolean;
		redgifsChannelId?: string;
		withAlias?: boolean;
		aliasLinks?: Array<string>;
		over18?: boolean;
		pinned?: boolean;
		redgifsLink?: string;
	};
	TIKTOK?: {
		music?: ({
			mode: "none";
		} | {
			mode: "auto";
		} | {
			mode: "track";
			clipId: string;
			trackId?: string;
			title?: string;
			artist?: string;
			countryCode?: string;
			musicVolume?: number;
			originalVolume?: number;
			startMs?: number;
			endMs?: number;
		});
		allowDuet?: boolean;
		allowStitch?: boolean;
		allowComments?: boolean;
		isDirectPost?: boolean;
		isAigc?: boolean;
		brandOrganicToggle?: boolean;
		brandContentToggle?: boolean;
		coverTimestampMs?: number;
		audienceSettings?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
	};
	YOUTUBE?: {
		category?: string;
		madeForKids?: boolean;
		notifySubscribers?: boolean;
		visibility?: "public" | "unlisted" | "private";
		tags?: Array<string>;
		playlistId?: string;
		containsSyntheticMedia?: boolean;
		contentDisclosure?: Array<string>;
	};
	FANSLY?: {
		postToWalls?: Array<string>;
		pinToWalls?: Array<string>;
		postToFyp?: boolean;
		fypOnly?: boolean;
		tipgoal?: string | null;
		media?: Array<{
			bundleId?: string;
			items: Array<{
				id: string;
				source: "POSTTU" | "FANSLY" | "ONLYFANS" | "FANVUE";
				previewId?: string | null;
				coverId?: string | null;
				sourceChannelId?: string | null;
				isPreview?: boolean | null;
				isCover?: boolean | null;
			}>;
			order?: number;
			permissions?: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				subscription?: {
					id: string;
					name?: string;
					before?: number;
					after?: number;
				};
				list?: {
					id: string;
					label?: string;
				};
				validAfter?: number | null;
				validBefore?: number | null;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
		lockedText?: Array<{
			id?: string;
			text: string;
			permissions: (Array<{
				price?: number;
				following?: boolean;
				subscribed?: boolean;
				tipped?: number;
			}> | Array<{
				id?: string;
				flags: number;
				verificationFlags?: number | null;
				metadata?: string | null;
				validAfter?: number | null;
				validBefore?: number | null;
				price?: number;
				type?: number;
				accountId?: string;
				accountMediaId?: string;
				verificationMetadata?: string | null;
			}>);
		}>;
		pollPermissions?: (Array<{
			following?: boolean;
			subscribed?: boolean;
			subscription?: {
				id: string;
				name?: string;
			};
		}> | Array<{
			id?: string;
			flags: number;
			verificationFlags?: number | null;
			metadata?: string | null;
			validAfter?: number | null;
			validBefore?: number | null;
			price?: number;
			type?: number;
			accountId?: string;
			accountMediaId?: string;
			verificationMetadata?: string | null;
		}>);
		replyPermissions?: (Array<{
			following?: boolean;
			subscribed?: boolean;
			tipped?: number;
			followedByMe?: boolean;
			mediaPurchases?: number;
		}> | Array<{
			id?: string;
			flags: number;
			verificationFlags?: number | null;
			metadata?: string | null;
			validAfter?: number | null;
			validBefore?: number | null;
			price?: number;
			type?: number;
			accountId?: string;
			accountMediaId?: string;
			verificationMetadata?: string | null;
		}>);
		price?: 0;
		expiration?: number;
	};
	ONLYFANS?: {
		price?: number;
		freeMedia?: Array<string>;
		expiration?: number;
	};
	FANVUE?: {
		audience?: "subscribers" | "followers-and-subscribers";
		price?: number;
		mediaPreviewUuid?: string;
		publishAt?: string;
		expiresAt?: string;
		collectionUuids?: Array<string>;
	};
	INSTAGRAM?: {
		userTags?: Array<{
			username: string;
			x: number;
			y: number;
		}>;
		locationId?: string;
		shareToFeed?: boolean;
		coverTimestampMs?: number;
	};
	FACEBOOK?: {
		shareToFeed?: boolean;
		place?: string;
	};
	PINTEREST?: {
		boardId: string;
		boardSectionId?: string;
		linkTo?: string;
		aiDisclosures?: Array<"AI_MODIFIED" | "SYNTHETIC_PERFORMER">;
		altText?: string;
	};
	REDGIFS?: {
		tags: Array<string>;
		private?: boolean;
		keepAudio?: boolean;
		linkedRedditPostIds?: Array<string>;
		aliasLinks?: Array<string>;
		cut?: {
			start: number;
			end: number;
		};
	};
	TELEGRAM?: {
		silent?: boolean;
	};
	DISCORD?: {
		channelId?: string;
		silent?: boolean;
	};
	MASTODON?: {
		visibility?: "public" | "unlisted" | "private" | "direct";
		sensitive?: boolean;
		spoilerText?: string;
		language?: string;
	};
	THREADS?: {
		reply_control?: "everyone" | "accounts_you_follow" | "mentioned_only" | "parent_post_author_only" | "followers_only";
		allowlisted_country_codes?: Array<string>;
		alt_text?: string;
		link_attachment?: string;
		topic_tag?: string;
		is_spoiler_media?: boolean;
		enable_reply_approvals?: boolean;
		crossreshare_to_ig?: boolean;
		crossreshare_to_ig_dark_mode?: boolean;
		location_id?: string;
		is_ghost_post?: boolean;
	};
	BLUESKY?: {
		replySettings: Array<({
			$type: "app.bsky.feed.threadgate#mentionRule";
		} | {
			$type: "app.bsky.feed.threadgate#followingRule";
		} | {
			$type: "app.bsky.feed.threadgate#followerRule";
		} | {
			$type: "app.bsky.feed.threadgate#listRule";
			list: string;
		})>;
		langs?: Array<string>;
		labels?: Array<string>;
	};
	LINKEDIN?: {
		visibility?: "PUBLIC" | "CONNECTIONS";
		documentTitle?: string;
		pageCount?: number;
		postType?: "post" | "document" | "poll" | "multiImage" | "singleImage" | "singleVideo" | "article";
	};
	GOOGLE_BUSINESS?: {
		locations?: Array<string>;
		topicType?: "STANDARD" | "EVENT" | "OFFER";
		callToAction?: {
			actionType: "BOOK" | "ORDER" | "SHOP" | "LEARN_MORE" | "SIGN_UP" | "CALL";
			url?: (string | "");
		};
		event?: {
			title: string;
			startDate: string;
			endDate: string;
		};
		offer?: {
			couponCode?: string;
			redeemUrl?: (string | "");
			terms?: string;
		};
		locationOverrides?: Record<string, {
			summary?: string;
			callToActionUrl?: (string | "");
			couponCode?: string;
			redeemUrl?: (string | "");
		}>;
	};
	threadCounter?: {
		enabled?: boolean;
		format?: "(1/N)" | "1/N" | "[1/N]" | "1/" | "🧵 1/" | "custom" | "none";
		placement?: "bottom" | "top" | "inline";
		customTemplate?: string;
	};
};

export type Piece = {
	name: string;
	displayName: string;
	description: string;
	logoUrl?: string | null;
	version: string;
	category: string;
	actions?: Array<PieceAction>;
	triggers?: Array<PieceTrigger>;
};

export type PieceAction = {
	name: string;
	displayName: string;
	description: string;
	props: Record<string, PieceProperty>;
};

export type PieceDetailsResponse = {
	data: Piece;
	success?: boolean;
};

export type PieceProperty = {
	name: string;
	displayName: string;
	type: string;
	required: boolean;
	description?: string;
	options?: Array<Record<string, unknown>>;
	default?: unknown;
};

export type PieceTrigger = {
	name: string;
	displayName: string;
	description: string;
	props?: Record<string, PieceProperty>;
};

export type PiecesListResponse = {
	pieces: Array<Piece>;
	total: number;
	nextCursor: number | null;
};

export type PinterestBaseInput = {
	channelId: string;
};

export type PinterestBoard = {
	id: string;
	created_at?: string;
	board_pins_modified_at?: string;
	name?: string;
	description?: string | null;
	collaborator_count?: number;
	pin_count?: number;
	follower_count?: number;
	media?: {
		image_cover_url?: string | null;
		pin_thumbnail_urls?: Array<string>;
	};
	owner?: {
		username: string;
	};
	privacy?: string;
	is_ads_only?: boolean;
	[key: string]: unknown;
};

export type PinterestBoardLookupInput = {
	channelId: string;
	board_id: string;
};

export type PinterestBoardSection = {
	id: string;
	name: string;
};

export type PinterestCreateBoardInput = {
	channelId: string;
	name: string;
	description?: string | null;
	privacy?: "PUBLIC" | "SECRET";
	is_ads_only?: boolean;
};

export type PinterestCreateBoardSectionInput = {
	channelId: string;
	board_id: string;
	name: string;
	ad_account_id?: string;
};

export type PinterestDeleteBoardInput = {
	channelId: string;
	board_id: string;
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
};

export type PinterestDeleteBoardSectionInput = {
	channelId: string;
	board_id: string;
	section_id: string;
	ad_account_id?: string;
};

export type PinterestDeletePinInput = {
	channelId: string;
	params: Record<string, unknown>;
};

export type PinterestGetUserPinsInput = {
	channelId: string;
	pin_filter?: "exclude_native" | "exclude_repins" | "has_been_promoted";
	pin_metrics?: boolean;
	include_protected_pins?: boolean;
	pin_type?: "PRIVATE";
	creative_types?: Array<string>;
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
};

export type PinterestListBoardPinsInput = {
	channelId: string;
	board_id: string;
	pin_filter?: "exclude_native" | "exclude_repins" | "has_been_promoted";
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
};

export type PinterestListBoardSectionPinsInput = {
	channelId: string;
	board_id: string;
	section_id: string;
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
};

export type PinterestListBoardSectionsInput = {
	channelId: string;
	board_id: string;
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
};

export type PinterestListBoardSectionsResponse = {
	items: Array<PinterestBoardSection>;
	bookmark?: string | null;
} | null;

export type PinterestListBoardsInput = {
	channelId: string;
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
};

export type PinterestListBoardsResponse = {
	items: Array<PinterestBoard>;
	bookmark?: string | null;
} | null;

export type PinterestListMediaInput = {
	channelId: string;
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
};

export type PinterestListMediaUploadsResponse = {
	items: Array<PinterestMediaUpload>;
	bookmark?: string | null;
} | null;

export type PinterestListPinsResponse = {
	bookmark?: string | null;
	items: Array<PinterestPin>;
} | null;

export type PinterestListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type PinterestMediaGetResponse = {
	success: boolean;
	data: PinterestMediaUploadDetails;
};

export type PinterestMediaListResponse = {
	success: boolean;
	data: PinterestListMediaUploadsResponse;
};

export type PinterestMediaLookupInput = {
	channelId: string;
	params: Record<string, unknown>;
};

export type PinterestMediaRegisterInput = {
	channelId: string;
	params: Record<string, unknown>;
};

export type PinterestMediaRegisterResponse = {
	success: boolean;
	data: PinterestRegisterMediaUploadResponse;
};

export type PinterestMediaUpload = {
	media_id: string;
	media_type?: string;
	status: string;
	bookmark?: string | null;
};

export type PinterestMediaUploadDetails = {
	media_id: string;
	media_type?: string;
	status: string;
} | null;

export type PinterestMultiplePinAnalyticsInput = {
	channelId: string;
	pin_ids: Array<string>;
	start_date: string;
	end_date: string;
	app_types?: Array<string>;
	metric_types: Array<string>;
	ad_account_id?: string;
};

export type PinterestMultiplePinAnalyticsResponse = Record<string, ({
	summary_metrics?: (Record<string, number | null> | {
		data_status?: string;
		date?: string;
		metrics: Record<string, number | null>;
		[key: string]: unknown;
	} | null);
	daily_metrics?: Array<{
		data_status?: string;
		date?: string;
		metrics?: Record<string, number | null> | null;
		[key: string]: unknown;
	}> | null;
	lifetime_metrics?: Record<string, number | null> | null;
	[key: string]: unknown;
} | Record<string, {
	summary_metrics?: (Record<string, number | null> | {
		data_status?: string;
		date?: string;
		metrics: Record<string, number | null>;
		[key: string]: unknown;
	} | null);
	daily_metrics?: Array<{
		data_status?: string;
		date?: string;
		metrics?: Record<string, number | null> | null;
		[key: string]: unknown;
	}> | null;
	lifetime_metrics?: Record<string, number | null> | null;
	[key: string]: unknown;
}>)>;

export type PinterestPin = {
	alt_text?: string | null;
	board_id?: string;
	board_owner?: {
		username: string;
	};
	board_section_id?: string | null;
	created_at?: string;
	creative_type?: string;
	description?: string | null;
	dominant_color?: string | null;
	has_been_promoted?: boolean;
	id: string;
	is_owner?: boolean;
	is_standard?: boolean;
	link?: string | null;
	media?: {
		media_type?: string;
		video_url?: string | null;
		images?: Record<string, {
			width?: number;
			height?: number;
			url: string;
		}>;
		items?: Array<{
			media_type?: string;
			video_url?: string | null;
			images?: Record<string, {
				width?: number;
				height?: number;
				url: string;
			}>;
			[key: string]: unknown;
		}>;
		[key: string]: unknown;
	} | null;
	parent_pin_id?: string | null;
	pin_metrics?: Record<string, Record<string, number>>;
	title?: string | null;
	[key: string]: unknown;
};

export type PinterestPinLookupInput = {
	channelId: string;
	pinId: string;
	adAccountId?: string;
};

export type PinterestPinMutationInput = {
	channelId: string;
	pinId: string;
	adAccountId?: string;
	params: Record<string, unknown>;
};

export type PinterestPostAnalyticsMultipleResponse = {
	success: boolean;
	data: PinterestMultiplePinAnalyticsResponse;
	partial?: boolean;
	warnings?: Array<{
		index: number;
		code: string;
	}>;
};

export type PinterestPostDeleteResponse = {
	success: boolean;
	data: {
		id?: string;
		resource?: PinterestPin;
		success: boolean;
	} | null;
};

export type PinterestPostGetResponse = {
	success: boolean;
	data: (PinterestPin & Record<string, unknown> | null);
};

export type PinterestPostListResponse = {
	success: boolean;
	data: PinterestPostsListResponse;
};

export type PinterestPostSaveResponse = {
	success: boolean;
	data: (PinterestPin & Record<string, unknown> | null);
};

export type PinterestPostSummary = {
	id: string;
	platform: "pinterest";
	title?: string | null;
	text?: string | null;
	mediaUrls: Array<string>;
	url?: string | null;
	permalink: string;
	createdAt?: string;
	stats?: {
		likes?: number;
		comments?: number;
	};
	raw: PinterestPin;
	[key: string]: unknown;
};

export type PinterestPostUpdateResponse = {
	success: boolean;
	data: (PinterestPin & Record<string, unknown> | null);
};

export type PinterestPostsListResponse = {
	posts: Array<PinterestPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	raw: Array<PinterestPin>;
} | null;

export type PinterestRegisterMediaUploadResponse = {
	media_id: string;
	media_type?: string;
	upload_parameters: Record<string, string>;
	upload_url: string;
} | null;

export type PinterestUpdateBoardInput = {
	channelId: string;
	board_id: string;
	ad_account_id?: string;
	bookmark?: string;
	page_size?: number;
	name?: string;
	description?: string | null;
	privacy?: "PUBLIC" | "SECRET";
};

export type PinterestUpdateBoardSectionInput = {
	channelId: string;
	board_id: string;
	section_id: string;
	name: string;
	ad_account_id?: string;
};

export type PinterestUserAccount = {
	account_type?: string;
	id: string;
	profile_image?: string;
	website_url?: string;
	username?: string;
	about?: string;
	business_name?: string;
	board_count?: number;
	pin_count?: number;
	follower_count?: number;
	following_count?: number;
	monthly_views?: number;
	[key: string]: unknown;
} | null;

export type PinterestUserBoardDeleteResponse = {
	success: boolean;
	data: {
		id?: string;
		resource?: PinterestBoard;
		success: boolean;
	} | null;
};

export type PinterestUserBoardPinsResponse = {
	success: boolean;
	data: PinterestListPinsResponse;
};

export type PinterestUserBoardSectionCreateResponse = {
	success: boolean;
	data: (PinterestBoardSection & Record<string, unknown> | null);
};

export type PinterestUserBoardSectionDeleteResponse = {
	success: boolean;
	data: {
		id?: string;
		resource?: {
			id: string;
			name?: string;
		};
		success: boolean;
	} | null;
};

export type PinterestUserBoardSectionPinsResponse = {
	success: boolean;
	data: PinterestListPinsResponse;
};

export type PinterestUserBoardSectionUpdateResponse = {
	success: boolean;
	data: (PinterestBoardSection & Record<string, unknown> | null);
};

export type PinterestUserBoardUpdateResponse = {
	success: boolean;
	data: (PinterestBoard & Record<string, unknown> | null);
};

export type PinterestUserCreateBoardResponse = {
	success: boolean;
	data: (PinterestBoard & Record<string, unknown> | null);
};

export type PinterestUserGetBoardResponse = {
	success: boolean;
	data: (PinterestBoard & Record<string, unknown> | null);
};

export type PinterestUserGetBoardSectionsResponse = {
	success: boolean;
	data: PinterestListBoardSectionsResponse;
};

export type PinterestUserGetBoardsResponse = {
	success: boolean;
	data: PinterestListBoardsResponse;
};

export type PinterestUserGetMeResponse = {
	success: boolean;
	data: PinterestUserAccount;
};

export type PinterestUserGetPinsResponse = {
	success: boolean;
	data: PinterestListPinsResponse;
};

export type PlatformError = {
	error: string;
	success?: false;
	code?: string;
	requestId?: string;
	requiredScope?: string;
	details?: Record<string, unknown>;
	required?: number;
	remaining?: number;
	retryAfter?: number;
	retryable?: boolean;
	partial?: boolean;
	messageIds?: Array<(string | number)>;
	outcome?: "partial_write" | "unconfirmed";
	outcomes?: Array<{
		index: number;
		success: boolean;
		code?: string;
		localSuccess?: boolean;
	}>;
	issues?: Array<{
		path: Array<(string | number)>;
		code: string;
	}>;
	[key: string]: unknown;
};

export type PlatformProfileOverview = {
	platform: string;
	externalSenderId: string;
	username: string;
	displayName: string;
	avatarUrl: string | null;
	bio: string | null;
	externalUrl: string | null;
	customData: Record<string, unknown>;
	[key: string]: unknown;
} | null;

export type PostApproveResponse = {
	data: Array<string>;
	receipts?: Array<PostReceipt>;
	success: boolean;
};

export type PostApprovedBy = {
	id: string;
	userId: string;
	user: {
		firstName: string;
		lastName: string;
		profileImage: string | null;
	};
};

export type PostAssignedApprover = {
	id: string;
	userId: string;
	user: {
		firstName: string;
		lastName: string;
		profileImage: string | null;
	};
};

export type PostBulkStatusResponse = {
	success: boolean;
	data: {
		posts: Array<BulkStatusPost>;
		summary: {
			delivery: PostDelivery;
			total: number;
			completed: number;
			processing: number;
			failed: number;
			isFinished: boolean;
		};
	};
	error?: string;
};

export type PostBulkUploadResponse = {
	causeCode?: string;
	retryAfter?: number;
	code?: string;
	requestId?: string;
	retryable?: boolean;
	partial?: boolean;
	outcome?: string;
	outcomes?: Array<{
		id: string;
		accepted: boolean;
	}>;
	success: boolean;
	bulkUploadGroupId: string;
	postIds: Array<string>;
	count: number;
	error?: string;
};

export type PostChannel = {
	id: string;
	username: string;
	displayName: string | null;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	profileImgUrl: string | null;
	platformId: string;
} | null;

export type PostCreateResponse = {
	receipts?: Array<PostReceipt>;
	outcomes?: Array<{
		id: string;
		accepted: boolean;
	}>;
	data: Array<string>;
	scheduledFor?: string | null;
	autoShifted?: boolean;
	success: boolean;
	error?: string;
	message?: string;
};

export type PostDeleteResponse = {
	data: {
		success: boolean;
	};
	success: boolean;
	outcomes?: Array<{
		id: string;
		platform: string;
		channelId: string;
		locationId?: string;
		outcome: "complete" | "rejected" | "unconfirmed" | "not_attempted";
		code?: string;
	}>;
	partial?: true;
	retryable?: false;
	error?: string;
	message?: string;
};

export type PostDelivery = {
	counts: Record<string, number>;
	total: number;
	nextAttemptAt: string | null;
	allPublished: boolean;
};

export type PostDetail = {
	publishing: PublishingSummary;
	postId?: string | null;
	permalink?: string | null;
	publishedAt?: string | null;
	title?: string | null;
	id: string;
	text: string | null;
	richText?: string | null;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	channelId: string;
	scheduledFor: string | null;
	postStatus: string;
	failureReason?: string | null;
	lastPublishError?: string | null;
	publishRetryCount?: number;
	postType?: string | null;
	isNsfw: boolean;
	media: Array<PostMedia>;
	tags: Array<PostTag>;
	approvedBy?: Array<PostApprovedBy>;
	assignedApprovers?: Array<PostAssignedApprover>;
	createdAt: string;
	updatedAt: string;
	profile?: PostProfile;
	publishHistory: Array<PublishHistoryEntry>;
	childrenPosts?: Array<{
		publishing: PublishingSummary;
		postId?: string | null;
		permalink?: string | null;
		publishedAt?: string | null;
		title?: string | null;
		id: string;
		text: string | null;
		richText?: string | null;
		platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
		channelId: string;
		scheduledFor: string | null;
		postStatus: string;
		failureReason?: string | null;
		lastPublishError?: string | null;
		publishRetryCount?: number;
		postType?: string | null;
		isNsfw: boolean;
		media: Array<PostMedia>;
		approvedBy?: Array<PostApprovedBy>;
		assignedApprovers?: Array<PostAssignedApprover>;
		createdAt: string;
		updatedAt: string;
		publishHistory?: Array<PublishHistoryEntry>;
	}>;
};

export type PostDispatchFailure = {
	causeCode?: string;
	retryAfter?: number;
	code?: "PARTIAL_WRITE" | "UNCONFIRMED";
	requestId?: string;
	partial?: boolean;
	retryable?: false;
	outcome?: "partial_write" | "unconfirmed";
	success: false;
	error: string;
	data: Array<string>;
	outcomes: Array<{
		id: string;
		accepted: boolean;
	}>;
};

export type PostGetResponse = {
	success: boolean;
	data: {
		requestedId: string;
		posts: Array<PostDetail>;
		scheduledPosts: Array<ScheduledPostGroup>;
	};
};

export type PostItem = {
	publishing: PublishingSummary;
	postId?: string | null;
	permalink?: string | null;
	publishedAt?: string | null;
	title?: string | null;
	id: string;
	text: string | null;
	richText?: string | null;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	channelId: string;
	scheduledFor: string | null;
	postStatus: string;
	failureReason?: string | null;
	lastPublishError?: string | null;
	publishRetryCount?: number;
	postType?: string | null;
	isNsfw: boolean;
	media: Array<PostMedia>;
	tags: Array<PostTag>;
	channel: (PostChannel & unknown);
	approvedBy?: Array<PostApprovedBy>;
	assignedApprovers?: Array<PostAssignedApprover>;
	createdAt: string;
	updatedAt: string;
};

export type PostListItem = {
	id: string;
	channelId: string;
	text: string | null;
	title?: string | null;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	postStatus: string;
	scheduledFor: string | null;
	publishing: PublishingSummary;
	failureReason?: string | null;
	lastPublishError?: string | null;
	publishRetryCount?: number;
	updatedAt: string;
	channel: {
		username: string | null;
	} | null;
	metrics?: unknown;
};

export type PostMedia = {
	id: string;
	width: number | null;
	height: number | null;
	status?: string;
	storageId: string;
	url?: string;
	mime: string | null;
	durationSeconds?: number | null;
	createdAt: string;
};

export type PostMoveToDraftResponse = {
	data: {
		count: number;
		success: boolean;
		postId: string;
	};
	success: boolean;
	error?: string;
	message?: string;
};

export type PostProfile = {
	username: string | null;
	displayName: string | null;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	profileImgUrl: string | null;
	channelId: string;
} | null;

export type PostReceipt = {
	id: string;
	channelId: string;
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	postStatus: string;
	scheduledFor: string | null;
	statusUrl: string;
	publishing: PublishingSummary;
};

export type PostRejectResponse = {
	data: {
		success: boolean;
		updatedCount: number;
	};
	success: boolean;
	error?: string;
	message?: string;
};

export type PostTag = {
	id: string;
	name: string;
	color: string;
};

export type PostUpdateResponse = {
	data: {
		id: string;
		replacedRetry: boolean;
		publishing: PublishingSummary;
		postStatus: string;
		scheduledFor: string | null;
	};
	success: boolean;
	error?: string;
	message?: string;
};

export type PostsListResponse = {
	data: Array<PostListItem>;
	cursor?: string | null;
	hasMore: boolean;
	success: boolean;
	error?: string;
};

export type ProfileOverviewInput = {
	platform: string;
	externalSenderId?: string;
	username?: string;
	channelId?: string | null;
};

export type ProfileOverviewResponse = {
	success: boolean;
	data: PlatformProfileOverview;
};

export type PublishHistoryEntry = {
	at: string;
	phase: string;
	reasonCode?: string | null;
	failedAttempts?: number;
	nextAttemptAt?: string | null;
	intent?: string | null;
	requestedFor?: string | null;
	initialFor?: string | null;
};

export type PublishWorkflowResponse = {
	data: {
		workflow: {
			id: string;
			name: string;
			isActive: boolean;
			publishedVersionId?: string | null;
		};
		version: {
			id: string;
			version: number;
			note?: string | null;
			createdAt: string;
		};
	};
	success?: boolean;
};

export type PublishingSummary = {
	phase: "queued" | "scheduled" | "awaiting_approval" | "preparing_media" | "publishing" | "retry_scheduled" | "verifying" | "delayed" | "published" | "handed_off" | "failed" | "draft" | "rejected" | "canceled" | "deleted" | "unknown";
	intent: string;
	requestedAt: string | null;
	requestedFor: string | null;
	initialFor: string | null;
	deadline: string | null;
	lastAttemptAt: string | null;
	failedAttempts: number;
	nextAttemptAt: string | null;
	reason: {
		code: "RATE_LIMITED" | "PLATFORM_UNAVAILABLE" | "CONNECTION_REQUIRED" | "PERMISSION_DENIED" | "ACCOUNT_LIMIT" | "INVALID_MEDIA" | "INVALID_CONTENT" | "POLICY_RESTRICTION" | "DUPLICATE" | "UNCONFIRMED" | "DISPATCH_UNCONFIRMED" | "MEDIA_PENDING" | "MEDIA_FAILED" | "QUOTA_SHIFT" | "DEADLINE_REACHED" | "ATTEMPTS_EXHAUSTED" | "SCHEDULE_MISSED" | "PUBLISH_FAILED" | "RETRY_UNCONFIRMED" | "UPLOAD_WARNING";
		message: string;
	} | null;
	nextAction: "none" | "wait" | "request_approval" | "reconnect" | "review_access" | "edit" | "verify_on_platform" | "contact_support" | "review" | "finish_in_app";
	checkAfter: string | null;
	revision: number;
};

export type RedditBaseInput = {
	channelId: string;
};

export type RedditCommentIdResult = {
	id: string;
};

export type RedditCommentReplyInput = {
	channelId: string;
	commentId: string;
	text: string;
};

export type RedditCommentReplyResult = {
	id: string;
	author?: string;
	body?: string;
	permalink?: string;
	parent_id?: string;
	parentId?: string;
	link_id?: string;
	created_utc?: number;
	createdUtc?: number;
};

export type RedditCommentVoteInput = {
	channelId: string;
	commentId: string;
	direction: "up" | "down" | "un";
};

export type RedditCreateCommentInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
};

export type RedditDeleteCommentInput = {
	channelId: string;
	commentId: string;
};

export type RedditDeletePostsInput = {
	channelId: string;
	postIds: Array<string>;
};

export type RedditEditReceipt = {
	message: string;
	status: 200;
	data: null;
	id?: string;
	localSuccess?: true;
};

export type RedditGetPostInput = {
	channelId: string;
	postId: string;
};

export type RedditGetUserInfoInput = {
	channelId?: string;
	fullnames?: Array<string>;
	url?: string;
	subreddits?: Array<string>;
};

export type RedditGetUserInput = {
	channelId: string;
	username: string;
};

export type RedditInfoComment = {
	kind: "comment";
	id: string;
	fullname: string;
	author: {
		id: string | null;
		name: string;
		avatar: string | null;
	};
	body: string;
	score: number;
	created_utc: number | null;
	createdUtc: number | null;
	permalink: string;
	link_id?: string | null;
	parent_id?: string | null;
	parentId?: string | null;
	is_submitter?: boolean;
	subreddit: string | null;
	[key: string]: unknown;
};

export type RedditInfoItem = (RedditInfoSubmission | RedditInfoComment | RedditInfoSubreddit | null | {
	kind: "unknown";
	[key: string]: unknown;
});

export type RedditInfoResponseData = {
	items: Array<RedditInfoItem>;
	count: number;
};

export type RedditInfoSubmission = {
	kind: "submission";
	id: string;
	fullname: string;
	title: string;
	body: string;
	selftext: string;
	url: string;
	author: string;
	score: number;
	num_comments: number;
	numComments: number;
	num_crossposts?: number;
	numCrossposts?: number;
	upvote_ratio?: number | null;
	upvoteRatio?: number | null;
	created_utc: number | null;
	createdUtc: number | null;
	over_18: boolean;
	over18: boolean;
	pinned: boolean;
	spoiler: boolean;
	subreddit: string | null;
	subreddit_type?: string | null;
	subredditType?: string | null;
	permalink: string;
	[key: string]: unknown;
};

export type RedditInfoSubreddit = {
	kind: "subreddit";
	id?: string | null;
	fullname?: string | null;
	name: string;
	display_name: string;
	title: string;
	description?: string;
	public_description?: string;
	subscribers?: number;
	over18?: boolean;
	over_18?: boolean;
	icon_img?: string;
	created_utc?: number | null;
	createdUtc?: number | null;
	prefixed_name: string;
	url: string;
	[key: string]: unknown;
};

export type RedditListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type RedditMe = {
	id: string;
	name: string;
	icon_img: string;
	iconImg: string;
	total_karma: number;
	totalKarma: number;
	awardee_karma: number;
	awardeeKarma: number;
	awarder_karma: number;
	awarderKarma: number;
	link_karma: number;
	linkKarma: number;
	comment_karma: number;
	commentKarma: number;
};

export type RedditPostCommentCreateResponse = {
	success: true;
	data: RedditCommentReplyResult;
};

export type RedditPostCommentDeleteResponse = {
	success: true;
	data: RedditCommentIdResult;
};

export type RedditPostCommentReplyResponse = {
	success: true;
	data: (RedditCommentReplyResult & unknown);
};

export type RedditPostCommentUpdateResponse = {
	success: true;
	data: RedditCommentIdResult;
};

export type RedditPostCommentVoteResponse = {
	success: true;
	data: (RedditVoteResult & unknown);
};

export type RedditPostData = {
	id: string;
	title: string;
	body: string;
	selftext: string;
	url: string;
	author: string;
	score: number;
	num_comments: number;
	numComments: number;
	num_crossposts: number;
	numCrossposts: number;
	upvote_ratio: number;
	upvoteRatio: number;
	created_utc: number;
	createdUtc: number;
	over_18: boolean;
	over18: boolean;
	pinned: boolean;
	spoiler: boolean;
	subreddit: string;
	subreddit_type: string;
	subredditType: string;
	permalink: string;
	media?: unknown;
	poll?: unknown;
	[key: string]: unknown;
};

export type RedditPostDeleteRecord = {
	id: string;
	action?: "remove";
	index?: number;
	success?: true;
	localSuccess?: true;
};

export type RedditPostDeleteResponse = {
	success: true;
	data: Array<RedditPostDeleteRecord>;
};

export type RedditPostGetResponse = {
	success: true;
	data: RedditPostData;
};

export type RedditPostListResponse = {
	success: true;
	data: RedditPostsListResponse;
};

export type RedditPostStickyResponse = {
	success: true;
	data: RedditStickyResult;
};

export type RedditPostSummary = {
	id: string;
	platform: "reddit";
	title?: string;
	text?: string;
	mediaUrls: Array<string>;
	url: string;
	permalink?: string;
	createdAt?: string;
	stats: {
		comments?: number;
		score?: number;
		upvoteRatio?: number;
	};
	raw: RedditPostData;
};

export type RedditPostUpdateResponse = {
	success: true;
	data: RedditEditReceipt;
};

export type RedditPostVoteResponse = {
	success: true;
	data: RedditVoteResult;
};

export type RedditPostsListResponse = {
	posts: Array<RedditPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	totalIsPageCount?: boolean;
	raw: Array<RedditPostData>;
};

export type RedditStickyInput = {
	channelId: string;
	postId: string;
	isSticky: boolean;
	slot?: number;
};

export type RedditStickyResult = {
	id: string;
	sticky: boolean;
};

export type RedditSubredditFlairRichtextSegment = {
	e: string;
	t?: string | null;
	a?: string | null;
	u?: string | null;
};

export type RedditSubredditFlairTemplate = {
	id: string;
	flair_template_id: string;
	text: string;
	flair_text: string;
	text_editable: boolean;
	flair_text_editable: boolean;
	text_color: string | null;
	flair_text_color: string | null;
	background_color: string | null;
	flair_background_color: string | null;
	css_class: string;
	flair_css_class: string;
	mod_only: boolean;
	max_emojis: number | null;
	allowable_content: string | null;
	flair_type: string | null;
	type: string | null;
	position: number | null;
	flair_position: number | null;
	richtext: Array<RedditSubredditFlairRichtextSegment>;
};

export type RedditSubredditFlairTemplatesInput = {
	subreddit: string;
	channelId?: string;
};

export type RedditSubredditFlairTemplatesResponse = {
	subreddit: string;
	is_flair_required: boolean;
	isFlairRequired: boolean;
	templates: Array<RedditSubredditFlairTemplate>;
	names: Array<string>;
	count: number;
};

export type RedditSubredditItem = {
	name: string;
	display_name: string;
	prefixed_name: string;
	url: string;
};

export type RedditSubredditSearchByNameInput = {
	query: string;
	include_nsfw?: boolean;
	exact?: boolean;
	channelId?: string;
};

export type RedditSubredditSearchByNameResponse = {
	subreddits: Array<RedditSubredditItem>;
	names: Array<string>;
	count: number;
};

export type RedditSubredditSearchInput = {
	query: string;
	limit?: number;
	channelId?: string;
};

export type RedditSubredditSearchResponse = {
	subreddits: Array<RedditSubredditSearchResult>;
	names: Array<string>;
	count: number;
};

export type RedditSubredditSearchResult = {
	id?: string | null;
	name: string;
	display_name: string;
	title: string;
	description?: string;
	public_description?: string;
	subscribers?: number;
	over18?: boolean;
	icon_img?: string;
	created_utc?: number | null;
	prefixed_name: string;
	url: string;
};

export type RedditSubredditWikiPage = {
	name: string;
	content_html: string | null;
	contentHtml: string | null;
	content_md: string | null;
	contentMd: string | null;
	may_revise: boolean | null;
	mayRevise: boolean | null;
	revision_date: number | null;
	revisionDate: number | null;
	revision_by: string | null;
	revisionBy: string | null;
	revision_id: string | null;
	revisionId: string | null;
	url: string | null;
};

export type RedditSubredditWikiPageInput = {
	subreddit: string;
	pageName: string;
	channelId?: string;
};

export type RedditSubredditWikiPageResponse = {
	subreddit: string;
	page: RedditSubredditWikiPage;
};

export type RedditSubredditWikiPagesInput = {
	subreddit: string;
	channelId?: string;
};

export type RedditSubredditWikiPagesResponse = {
	subreddit: string;
	pages: Array<RedditSubredditWikiPage>;
	names: Array<string>;
	count: number;
};

export type RedditUpdateCommentInput = {
	channelId: string;
	commentId: string;
	text?: string;
};

export type RedditUpdatePostInput = {
	channelId: string;
	postId: string;
	text: string;
};

export type RedditUserAccount = {
	id: string;
	name: string;
	icon_img: string | null;
	iconImg: string | null;
	created_utc: number;
	createdUtc: number;
	comment_karma: number;
	commentKarma: number;
	link_karma: number;
	linkKarma: number;
};

export type RedditUserGetMeResponse = {
	success: true;
	data: RedditMe;
};

export type RedditUserGetResponse = {
	success: true;
	data: RedditUserAccount;
};

export type RedditUserInfoResponse = {
	success: true;
	data: RedditInfoResponseData;
};

export type RedditUserSubredditFlairTemplatesResponse = {
	success: true;
	data: RedditSubredditFlairTemplatesResponse;
};

export type RedditUserSubredditWikiPageResponse = {
	success: true;
	data: RedditSubredditWikiPageResponse;
};

export type RedditUserSubredditWikiPagesResponse = {
	success: true;
	data: RedditSubredditWikiPagesResponse;
};

export type RedditUserSubredditsSearchByNameResponse = {
	success: true;
	data: RedditSubredditSearchByNameResponse;
};

export type RedditUserSubredditsSearchResponse = {
	success: true;
	data: RedditSubredditSearchResponse;
};

export type RedditVoteInput = {
	channelId: string;
	postId: string;
	type: "UPVOTE" | "DOWNVOTE" | "UNVOTE";
};

export type RedditVoteResult = {
	target_id: string;
	direction: "UPVOTE" | "DOWNVOTE" | "UNVOTE";
};

export type RedgifsAliasIdInput = {
	channelId: string;
	aliasId: string;
};

export type RedgifsAliasLink = {
	id: string;
	url?: string;
	gif: string;
	username?: string;
	[key: string]: unknown;
};

export type RedgifsAliasListResponse = {
	data: Array<RedgifsAliasLink>;
	status: 200;
	success: true;
};

export type RedgifsAliasResponse = {
	data: RedgifsAliasLink;
	status: 200;
	success: true;
};

export type RedgifsAnalyticsData = {
	datapoints?: number;
	contentViews?: {
		current: Array<number>;
		previous: Array<number>;
	};
	profileViews?: {
		current: Array<number>;
		previous: Array<number>;
	};
	likes?: {
		current: Array<number>;
		previous: Array<number>;
	};
	followers?: {
		current: Array<number>;
		previous: Array<number>;
	};
	gifs?: Array<{
		id: string;
		views: number;
		likes: number;
		image: string;
		tags: Array<string>;
	}>;
	social?: Array<{
		name: string;
		link: string;
		current: Array<number>;
		previous: Array<number>;
	}>;
	[key: string]: unknown;
};

export type RedgifsAnalyticsResponse = {
	data: RedgifsAnalyticsData;
	status: 200;
	success: true;
};

export type RedgifsBaseInput = {
	channelId: string;
};

export type RedgifsCreateAliasResponse = {
	data: RedgifsAliasLink;
	status: 200;
	success: true;
};

export type RedgifsDeleteAliasResponse = {
	data: (null | true | Record<string, unknown>);
	status: 200;
	success: true;
};

export type RedgifsDeleteGifResponse = {
	data: null;
	status: 200;
	success: true;
};

export type RedgifsError = {
	success: false;
	error: string;
};

export type RedgifsGetPostInput = {
	channelId: string;
	postId: string;
};

export type RedgifsGif = {
	id: string;
	userName?: string;
	description?: string | null;
	published?: boolean;
	likes?: number;
	views?: number;
	tags?: Array<string>;
	urls?: {
		hd?: string;
		sd?: string;
		poster?: string;
		thumbnail?: string;
		[key: string]: unknown;
	};
	[key: string]: unknown;
};

export type RedgifsGifIdInput = {
	channelId: string;
	gifId: string;
};

export type RedgifsHideGifInput = {
	channelId: string;
	gifId: string;
	home: boolean;
	trending: boolean;
};

export type RedgifsHideGifResponse = {
	data: null;
	status: 200;
	success: true;
};

export type RedgifsInsufficientScope = {
	error: string;
	message: string;
	requiredScope: string;
};

export type RedgifsListPostsInput = {
	channelId: string;
	type?: "g" | "i";
	order?: "new" | "old" | "recent" | "best" | "trending" | "oldest";
	limit?: number;
	cursor?: string;
};

export type RedgifsMeResponse = {
	data: RedgifsProfile;
	status: 200;
	success: true;
};

export type RedgifsPatchGifInput = {
	channelId: string;
	gifId: string;
	description?: string;
	tags?: Array<string> | null;
	niches?: Array<string>;
	sexuality?: string;
	published?: boolean;
	hideHome?: boolean;
	hideTrending?: boolean;
};

export type RedgifsPostListResponse = {
	data: RedgifsPostsListResponse;
	status: 200;
	success: true;
};

export type RedgifsPostResponse = {
	data: {
		gif: RedgifsGif;
		user?: (RedgifsProfile & Record<string, unknown> | null);
		niches?: Array<{
			id: string;
			name: string;
			[key: string]: unknown;
		}>;
		[key: string]: unknown;
	};
	status: 200;
	success: true;
};

export type RedgifsPostSummary = {
	id: string;
	platform: "redgifs";
	text?: string | null;
	mediaUrls: Array<string | null>;
	url: string;
	createdAt: string;
	stats: {
		likes?: number;
		[key: string]: unknown;
	};
	raw: RedgifsGif;
};

export type RedgifsPostsListResponse = {
	posts: Array<RedgifsPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	raw: Array<RedgifsGif>;
};

export type RedgifsProfile = {
	username: string;
	name?: string;
	profileImageUrl?: string | null;
	verified?: boolean;
	totalGifs?: number;
	followers?: number;
	views?: number;
	likes?: number;
	[key: string]: unknown;
};

export type RedgifsTagsResponse = {
	data: {
		tags: Array<{
			name: string;
			count?: number;
			[key: string]: unknown;
		}>;
		[key: string]: unknown;
	};
	status: 200;
	success: true;
};

export type RedgifsUpdateGifResponse = {
	data: (null | true | Record<string, unknown>);
	status: 200;
	success: true;
};

export type RedgifsVerificationRequired = (RedgifsError & {
	code: "VerifiedOnly";
});

export type RejectPost = {
	requestChanges?: boolean;
	postIds: Array<string>;
	reason?: string;
	clientTxId?: string;
};

export type ReportInboxItem = {
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	channelId?: string | null;
	inboxItemId?: string;
	externalCommentId?: string;
	externalPostId?: string;
	reason: string;
	details?: string | null;
	type?: "MESSAGE" | "COMMENT" | "MENTION" | "REVIEW";
};

export type ScheduledPostGroup = {
	delivery: PostDelivery;
	id: string;
	posts: Array<PostDetail>;
	scheduledFor: string | null;
	text: string | null;
	title: string | null;
	status: string;
	media?: Array<PostMedia>;
	channels?: Array<PostProfile>;
};

export type SendComment = {
	platform: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
	channelId: string;
	messageData: CreateComment;
	externalPostId?: string | null;
	externalCommentId?: string | null;
	inboxItemId?: string | null;
	isReply?: boolean;
};

export type SendMessage = {
	platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MESSENGER" | "FACEBOOK" | "INSTAGRAM" | "MASTODON" | "BLUESKY" | "TWITTER";
	channelId: string;
	messageData: CreateMessage;
	chatId: string;
	recipientId?: string;
	skipFollowUpCancellation?: boolean;
};

export type SetWorkflowActive = {
	id: string;
	isActive: boolean;
};

export type SetWorkflowTrigger = {
	workflowId: string;
	name: string;
	displayName: string;
	settings?: Record<string, unknown>;
	cronExpression?: string;
};

export type SimpleAutomationConditionGroup = {
	id: string;
	operator: "AND" | "OR";
	conditions: Array<({
		id: string;
		field: string;
		operator: "TEXT_CONTAINS" | "TEXT_DOES_NOT_CONTAIN" | "TEXT_EXACTLY_MATCHES" | "TEXT_DOES_NOT_EXACTLY_MATCH" | "TEXT_STARTS_WITH" | "TEXT_DOES_NOT_START_WITH" | "TEXT_ENDS_WITH" | "TEXT_DOES_NOT_END_WITH" | "TEXT_REGEX_MATCH" | "TEXT_IS_EMPTY" | "TEXT_IS_NOT_EMPTY" | "NUMBER_IS_GREATER_THAN" | "NUMBER_IS_LESS_THAN" | "NUMBER_IS_GREATER_THAN_OR_EQUAL" | "NUMBER_IS_LESS_THAN_OR_EQUAL" | "NUMBER_IS_EQUAL_TO" | "NUMBER_IS_NOT_EQUAL_TO" | "BOOLEAN_IS_TRUE" | "BOOLEAN_IS_FALSE" | "DATE_IS_BEFORE" | "DATE_IS_AFTER" | "DATE_IS_EQUAL" | "LIST_CONTAINS" | "LIST_DOES_NOT_CONTAIN" | "LIST_IS_EMPTY" | "LIST_IS_NOT_EMPTY" | "EXISTS" | "DOES_NOT_EXIST";
		value?: (string | number | boolean | Array<string>);
		caseSensitive?: boolean;
	} | SimpleAutomationConditionGroup)>;
};

export type SimpleAutomationConfig = {
	version?: 1;
	templateId?: string;
	category?: "auto_plug" | "auto_repost" | "comment_to_dm" | "auto_repurpose" | "auto_moderate" | "auto_cleanup";
	scope: {
		type: "GLOBAL" | "CHANNEL" | "POST";
		platforms?: Array<string>;
		channelIds?: Array<string>;
		postIds?: Array<string>;
	};
	trigger: {
		kind: "rss" | "post_metrics" | "new_comment" | "new_mention" | "new_dm" | "post_published" | "channel_metrics" | "post_failed" | "onlyfans.subscriptions.new" | "onlyfans.subscriptions.renewed" | "onlyfans.messages.ppv.unlocked";
		postTypes?: string;
	};
	conditions: SimpleAutomationConditionGroup;
	guardrails: {
		dedupeMode?: "ONCE_PER_POST" | "ONCE_PER_USER_PER_POST" | "ONCE_PER_COMMENT" | "ONCE_PER_CONVERSATION" | "ONCE_PER_EVENT" | "COOLDOWN" | "UNLIMITED";
		cooldownMinutes?: number;
		maxRunsPerPost?: number;
		monitorWindowHours?: number | null;
		autoCompleteOnFire?: boolean;
	};
	delay?: {
		enabled?: boolean;
		value?: number;
		unit?: "seconds" | "minutes" | "hours" | "days";
	};
	actions: Array<{
		id: string;
		type: "rss_publish" | "repurpose_video" | "auto_plug_comment" | "dm_reply" | "auto_repost" | "comment_to_dm" | "moderate_comment" | "cleanup_post" | "ai_rewrite" | "webhook" | "inbox_assign" | "inbox_status";
		displayName: string;
		settings: Record<string, unknown>;
	}>;
};

export type SimpleAutomationConvertResponse = {
	success: true;
	data: {
		workflowId: string;
		mode: "in_place" | "duplicate";
	};
};

export type SimpleAutomationDeleteResponse = {
	success: true;
	data: {
		deleted: true;
		id: string;
	};
};

export type SimpleAutomationDetails = {
	id: string;
	name: string;
	description: string | null;
	isActive: boolean;
	mode: "SIMPLE";
	scope: "GLOBAL" | "CHANNEL" | "POST";
	simpleTemplateId: string | null;
	simpleLifecycle: ("ACTIVE" | "PAUSED" | "COMPLETED" | "EXPIRED" | null);
	simpleConfig: (SimpleAutomationConfig | null);
	isOneOff: boolean;
	expiresAt: string | null;
	completedAt: string | null;
	createdAt: string;
	updatedAt: string;
	channelLinks: Array<{
		channelId: string;
		channel: {
			id: string;
			username: string;
			displayName: string | null;
			platform: string;
			status: string;
		};
	}>;
	_count: {
		runs: number;
		channelLinks: number;
		postLinks: number;
	};
	postLinks: Array<{
		id: string;
		postId: string;
		status: "PENDING_PUBLISH" | "ARMED" | "MUTED" | "TRIGGERED" | "EXPIRED";
		overrideSettings: {
			plugText?: string;
			dmText?: string;
			publicReplyText?: string;
			linkUrl?: string;
			customNotes?: string;
		} | null;
		triggeredCount: number;
		lastTriggeredAt: string | null;
		expiresAt: string | null;
	}>;
	runs: Array<{
		id: string;
		status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "PAUSED" | "CANCELED";
		durationMs: number | null;
		errorMessage: string | null;
		startedAt: string | null;
		finishedAt: string | null;
		createdAt: string;
	}>;
};

export type SimpleAutomationDetailsResponse = {
	success: true;
	data: SimpleAutomationDetails;
};

export type SimpleAutomationDryRunNode = {
	id: string;
	kind: "group" | "condition";
	operator?: "AND" | "OR";
	field?: string;
	conditionOperator?: string;
	expectedValue?: (string | number | boolean | Array<string>);
	passed: boolean;
	children?: Array<SimpleAutomationDryRunNode>;
};

export type SimpleAutomationDryRunResponse = {
	success: true;
	data: {
		matched: boolean;
		tree: SimpleAutomationDryRunNode;
		wouldRunActions: Array<{
			id: string;
			type: string;
			displayName: string;
		}>;
		delay: {
			enabled: boolean;
			value: number;
			unit: "seconds" | "minutes" | "hours" | "days";
		} | null;
	};
};

export type SimpleAutomationListResponse = {
	success: true;
	data: {
		automations: Array<SimpleAutomationSummary>;
	};
};

export type SimpleAutomationPostsResponse = {
	success: true;
	data: {
		updatedPosts: number;
	};
};

export type SimpleAutomationSummary = {
	id: string;
	name: string;
	description: string | null;
	isActive: boolean;
	mode: "SIMPLE";
	scope: "GLOBAL" | "CHANNEL" | "POST";
	simpleTemplateId: string | null;
	simpleLifecycle: ("ACTIVE" | "PAUSED" | "COMPLETED" | "EXPIRED" | null);
	simpleConfig: (SimpleAutomationConfig | null);
	isOneOff: boolean;
	expiresAt: string | null;
	completedAt: string | null;
	createdAt: string;
	updatedAt: string;
	channelLinks: Array<{
		channelId: string;
		channel: {
			id: string;
			username: string;
			displayName: string | null;
			platform: string;
		};
	}>;
	_count: {
		runs: number;
		channelLinks: number;
		postLinks: number;
	};
};

export type SnapchatAnalyticsStatsResponse = {
	success: boolean;
	data: (SnapchatStatsResponse & Record<string, unknown> | null);
};

export type SnapchatAssetStats = {
	sub_request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
	error_message?: string;
	asset_type?: string;
	asset_id?: string;
	timeseries?: Array<SnapchatTimeseries>;
	[key: string]: unknown;
};

export type SnapchatDiscoverUsersInput = {
	channelId: string;
};

export type SnapchatDiscoverUsersResponse = {
	success: boolean;
	data: SnapchatProfileResponse;
};

export type SnapchatGetAnalyticsStatsInput = {
	channelId: string;
	type: "profile" | "story" | "saved_story" | "spotlight";
	id?: string;
	limit?: number;
	cursor?: string;
};

export type SnapchatGetMeInput = {
	channelId: string;
};

export type SnapchatGetOrganizationProfilesInput = {
	channelId: string;
	organizationId?: string;
	limit?: number;
	cursor?: string;
};

export type SnapchatGetPostInput = {
	channelId: string;
	postId: Array<string>;
};

export type SnapchatGetPostOverviewInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type SnapchatGetSpotlightPostInput = {
	channelId: string;
	spotlightId: string;
};

export type SnapchatGetUserInput = {
	channelId: string;
	profileId?: string;
};

export type SnapchatListSavedStoriesInput = {
	channelId: string;
	visibility?: "ALL" | "VISIBLE_ON_PROFILE";
	limit?: number;
	cursor?: string;
};

export type SnapchatListSavedStorySnapsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
	savedStoryId: string;
};

export type SnapchatListSpotlightPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type SnapchatListStoriesInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type SnapchatListStorySnapsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
	storyId: string;
};

export type SnapchatMeResponse = {
	success: boolean;
	data: SnapchatProfileResponse;
};

export type SnapchatOrganizationProfilesResponse = {
	success: boolean;
	data: SnapchatProfileResponse;
};

export type SnapchatPaging = {
	next_page_id?: string;
	next_link?: string;
	next_page_link?: string;
	[key: string]: unknown;
};

export type SnapchatPostOverview = {
	mediaId?: string;
	avgViewTime?: number;
	completes?: number;
	interactions?: number;
	replies?: number;
	shares?: number;
	snapCombinedUniques?: number;
	snapCombinedViews?: number;
	snapPaidUniques?: number;
	snapPaidViews?: number;
	storyAvgViewTime?: number;
	storyFavorites?: number;
	storySubscribes?: number;
	storyUniques?: number;
	storyViewTime?: number;
	storyViews?: number;
	swipeDowns?: number;
	swipeUps?: number;
	uniqueSessions?: number;
	viewTime?: number;
	viewers?: number;
	views?: number;
	[key: string]: unknown;
};

export type SnapchatPostOverviewResponse = {
	success: boolean;
	data: Array<SnapchatPostOverview> | null;
};

export type SnapchatPostResponse = {
	success: boolean;
	data: {
		partial?: true;
		posts: Array<{
			postId: string;
			type: "story" | "spotlight" | "saved_story";
			media?: ({
				nextCursor?: string;
				partial?: true;
				warnings?: Array<{
					index: number;
					collection: string;
					code: string;
					retryAfter?: number;
				}>;
				request_id?: string;
				request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
				paging?: SnapchatPaging;
				snaps: Array<(SnapchatSubRequestResult & {
					snap?: SnapchatSnap;
				})>;
				[key: string]: unknown;
			} | SnapchatSpotlightsResponse);
			stats?: SnapchatStatsResponse;
			providerRequestId?: string;
			providerCode?: (string | number);
			providerStatus?: number;
			retryAfter?: number;
			code?: string;
			skipped?: true;
		}>;
	} | null;
};

export type SnapchatProfileLogoUrls = {
	original_logo_url?: string;
	discover_feed_logo_url?: string;
	mega_profile_logo_url?: string;
	manage_profile_logo_url?: string;
	[key: string]: unknown;
};

export type SnapchatProfileResponse = {
	nextCursor?: string;
	partial?: true;
	warnings?: Array<{
		index: number;
		collection: string;
		code: string;
		retryAfter?: number;
	}>;
	request_id?: string;
	request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
	paging?: SnapchatPaging;
	public_profile?: SnapchatPublicProfile;
	public_channels?: Array<(SnapchatSubRequestResult & {
		public_profile?: SnapchatPublicProfile;
		public_channel?: SnapchatPublicProfile;
		[key: string]: unknown;
	})>;
	public_profiles?: Array<(SnapchatSubRequestResult & {
		public_profile?: SnapchatPublicProfile;
		public_channel?: SnapchatPublicProfile;
		[key: string]: unknown;
	})>;
	[key: string]: unknown;
} | null;

export type SnapchatPublicProfile = {
	id?: string;
	organization_id?: string;
	display_name?: string;
	description?: string;
	category?: string;
	subcategory?: string;
	email?: string;
	phone_number?: string;
	website?: string;
	logo_urls?: SnapchatProfileLogoUrls;
	address_line_1?: string;
	locality?: string;
	administrative_district_level_1?: string;
	postal_code?: string;
	country?: string;
	snap_user_name?: string;
	store_id?: string;
	profile_type?: string;
	profile_tier?: string;
	share_authorized_data_with_api_partners?: boolean;
	subscriber_count?: number;
	[key: string]: unknown;
};

export type SnapchatSavedStoriesResponse = {
	success: boolean;
	data: SnapchatSavedStoriesResponsePayload;
};

export type SnapchatSavedStoriesResponsePayload = {
	nextCursor?: string;
	partial?: true;
	warnings?: Array<{
		index: number;
		collection: string;
		code: string;
		retryAfter?: number;
	}>;
	request_id?: string;
	request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
	paging?: SnapchatPaging;
	saved_stories?: Array<(SnapchatSubRequestResult & {
		saved_story?: SnapchatStory;
	})>;
	[key: string]: unknown;
} | null;

export type SnapchatSavedStorySnapsResponse = {
	success: boolean;
	data: SnapchatSnapsResponse;
};

export type SnapchatSearchUsersInput = {
	channelId: string;
	query: string;
};

export type SnapchatSearchUsersResponse = {
	success: boolean;
	data: SnapchatProfileResponse;
};

export type SnapchatSnap = {
	id?: string;
	story_id?: string;
	media_metadata?: SnapchatSnapMediaMetadata;
	created_at?: string;
	caption?: string;
	ml_tags?: Array<string>;
	title?: string;
	[key: string]: unknown;
};

export type SnapchatSnapMediaMetadata = {
	media_type?: "MEDIA_TYPE_IMAGE" | "MEDIA_TYPE_VIDEO";
	media_url?: string;
	thumbnail_url?: string;
	[key: string]: unknown;
};

export type SnapchatSnapsResponse = {
	nextCursor?: string;
	partial?: true;
	warnings?: Array<{
		index: number;
		collection: string;
		code: string;
		retryAfter?: number;
	}>;
	request_id?: string;
	request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
	paging?: SnapchatPaging;
	snaps?: Array<(SnapchatSubRequestResult & {
		snap?: SnapchatSnap;
	})>;
	[key: string]: unknown;
} | null;

export type SnapchatSpotlight = {
	id?: string;
	profile_id?: string;
	thumbnail_url?: string;
	media_url?: string;
	created_at?: string;
	status?: "SUBMITTED" | "LIVE" | "REJECTED";
	duration?: number;
	title?: string;
	caption?: string;
	hashtags?: Array<string>;
	ml_tags?: Array<string>;
	[key: string]: unknown;
};

export type SnapchatSpotlightListResponse = {
	success: boolean;
	data: (SnapchatSpotlightsResponse & Record<string, unknown> | null);
};

export type SnapchatSpotlightPostResponse = {
	success: boolean;
	data: (SnapchatSpotlightsResponse & Record<string, unknown> | null);
};

export type SnapchatSpotlightsResponse = {
	nextCursor?: string;
	partial?: true;
	warnings?: Array<{
		index: number;
		collection: string;
		code: string;
		retryAfter?: number;
	}>;
	request_id?: string;
	request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
	paging?: SnapchatPaging;
	spotlight?: SnapchatSpotlight;
	spotlights?: Array<(SnapchatSubRequestResult & {
		spotlight?: SnapchatSpotlight;
	})>;
	[key: string]: unknown;
};

export type SnapchatStatValue = {
	dimension_breakdown?: string;
	value?: string;
	percentage_value?: number;
	[key: string]: unknown;
};

export type SnapchatStatsField = {
	field?: {
		field_name?: string;
		report_dimension?: string;
		[key: string]: unknown;
	};
	stats?: Array<SnapchatStatValue>;
	[key: string]: unknown;
};

export type SnapchatStatsResponse = {
	nextCursor?: string;
	partial?: true;
	warnings?: Array<{
		index: number;
		collection: string;
		code: string;
		retryAfter?: number;
	}>;
	request_id?: string;
	request_status?: "SUCCESS" | "PARTIAL";
	granularity?: "DAY" | "TOTAL" | "LIFETIME";
	assets?: Array<SnapchatAssetStats>;
	paging?: SnapchatPaging;
	[key: string]: unknown;
};

export type SnapchatStoriesResponse = {
	success: boolean;
	data: SnapchatStoriesResponsePayload;
};

export type SnapchatStoriesResponsePayload = {
	nextCursor?: string;
	partial?: true;
	warnings?: Array<{
		index: number;
		collection: string;
		code: string;
		retryAfter?: number;
	}>;
	request_id?: string;
	request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
	paging?: SnapchatPaging;
	stories?: Array<(SnapchatSubRequestResult & {
		story?: SnapchatStory;
	})>;
	[key: string]: unknown;
} | null;

export type SnapchatStory = {
	id?: string;
	profile_id?: string;
	thumbnail_url?: string;
	created_at?: string;
	ended_at?: string;
	type?: "PUBLIC_STORY" | "SAVED_STORY";
	title?: string;
	updated_at?: string;
	[key: string]: unknown;
};

export type SnapchatStorySnapsResponse = {
	success: boolean;
	data: SnapchatSnapsResponse;
};

export type SnapchatSubRequestResult = {
	sub_request_status?: "SUCCESS" | "ERROR" | "PARTIAL";
	error_message?: string;
	[key: string]: unknown;
};

export type SnapchatTimeseries = {
	start_time?: string;
	end_time?: string;
	fields?: Array<SnapchatStatsField>;
	[key: string]: unknown;
};

export type SnapchatUserResponse = {
	success: boolean;
	data: SnapchatProfileResponse;
};

export type SubmissionError = {
	error: string;
	success?: false;
	code?: string;
	requestId?: string;
	partial?: boolean;
	retryable?: boolean;
	outcome?: "partial_write" | "unconfirmed" | "rejected";
	retryAfter?: number;
	stage?: string;
	providerStatus?: number;
	providerCode?: (string | number);
	accepted?: boolean;
	localSuccess?: boolean;
	causeCode?: string;
	failedStep?: string;
	acceptance?: string;
	data?: {
		messageId?: string | null;
		messageIds?: Array<string>;
		commentId?: string;
		postId?: string | null;
		campaignId?: string;
		scope?: string;
		results?: Array<{
			platform: string;
			channelId: string;
			jobId?: string;
			status: number;
			error?: string;
			[key: string]: unknown;
		}>;
		[key: string]: unknown;
	} | null;
	[key: string]: unknown;
};

export type SubredditConfig = {
	name: string;
	title?: string;
	link?: string;
	flairId?: string;
	flairText?: string;
	flairTextColor?: "light" | "dark";
	flairBackgroundColor?: string;
};

export type TagCreateResponse = {
	data: {
		id: string;
		name: string;
		color: string;
		createdAt: string;
	};
	success: boolean;
	error?: string;
};

export type TagDeleteResponse = {
	success: boolean;
	message?: string;
};

export type TagItem = {
	id: string;
	name: string;
	color: string;
	createdAt: string;
};

export type TagUpdateItemResponse = {
	success: boolean;
	error?: string;
	data: {
		tagId: string;
		action: string;
		itemId: string;
	};
	message?: string;
};

export type TagUpdateResponse = {
	data: {
		id: string;
		name: string;
		color: string;
		updatedAt: string;
	};
	success: boolean;
	error?: string;
};

export type TagsListResponse = {
	data: Array<TagItem>;
	success: boolean;
	error?: string;
};

export type TestWorkflowRun = {
	workflowId?: string;
	triggerPayload?: Record<string, unknown>;
};

export type ThreadsAuthProfile = {
	id: string;
	username: string;
	name?: string | null;
	threads_profile_picture_url: string;
	threads_biography?: string | null;
	is_verified: boolean;
} | null;

export type ThreadsBaseInput = {
	channelId: string;
};

export type ThreadsCreateCommentInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
};

export type ThreadsCreateCommentResponse = {
	success: boolean;
	data: ThreadsPublishResponse;
};

export type ThreadsCreatePollInput = {
	channelId: string;
	text: string;
	options: Array<string>;
	publishDelaySec?: number;
};

export type ThreadsCreatePollResponse = {
	success: boolean;
	data: ThreadsPublishResponse;
};

export type ThreadsCreateQuoteResponse = {
	success: boolean;
	data: ThreadsPublishResponse;
};

export type ThreadsDeletePostsInput = {
	channelId: string;
	postIds: Array<string>;
};

export type ThreadsDeletePostsResponse = {
	success: boolean;
	data: Array<ThreadsDeleteResult> | null;
};

export type ThreadsDeleteResult = {
	success: true;
	deleted_id: string;
};

export type ThreadsGetPollInput = {
	channelId: string;
	threadId: string;
};

export type ThreadsGetPostsInput = {
	channelId: string;
	postId: Array<string>;
};

export type ThreadsGetUserInput = {
	channelId: string;
	username: string;
};

export type ThreadsHideCommentInput = {
	channelId: string;
	externalCommentId: string;
	hide: "true" | "false";
};

export type ThreadsHideCommentResponse = {
	success: boolean;
	data: {
		success: true;
	} | null;
};

export type ThreadsKeywordSearchItem = {
	id: string;
	text?: string;
	media_type?: "TEXT" | "TEXT_POST" | "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | "AUDIO" | "REPOST_FACADE";
	permalink?: string;
	timestamp?: string;
	username?: string;
	has_replies?: boolean;
	is_quote_post?: boolean;
	is_reply?: boolean;
};

export type ThreadsListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type ThreadsListQuotesInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type ThreadsListRepostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type ThreadsLocation = {
	id?: (string | number);
	name?: string;
	address?: string;
	city?: string;
	country?: string;
	latitude?: number;
	longitude?: number;
	postal_code?: string;
};

export type ThreadsLocationSearchInput = {
	channelId: string;
	query?: string;
	latitude?: number;
	longitude?: number;
	fields?: string;
};

export type ThreadsLocationSearchResponse = {
	success: boolean;
	data: Array<ThreadsLocation> | null;
};

export type ThreadsMeResponse = {
	success: boolean;
	data: ThreadsAuthProfile;
};

export type ThreadsPollAttachment = {
	option_a: string;
	option_b: string;
	option_c?: string;
	option_d?: string;
	total_votes?: number;
	option_a_votes_percentage?: number;
	option_b_votes_percentage?: number;
	option_c_votes_percentage?: number;
	option_d_votes_percentage?: number;
	expiration_timestamp: string;
};

export type ThreadsPollResponse = {
	success: boolean;
	data: ThreadsThreadWithPoll;
};

export type ThreadsPost = {
	id: string;
	media_product_type: "THREADS";
	media_type: "TEXT_POST" | "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | "AUDIO" | "REPOST_FACADE";
	media_url?: string;
	permalink: string;
	owner?: {
		id: string;
	};
	username: string;
	text?: string;
	timestamp: string;
	shortcode?: string;
	thumbnail_url?: string;
	children?: {
		data: Array<ThreadsPost>;
	};
	is_quote_post: boolean;
	quoted_post?: {
		id: string;
	};
	reposted_post?: {
		id: string;
	};
};

export type ThreadsPostListResponse = {
	success: boolean;
	data: ThreadsPostsListResponse;
};

export type ThreadsPostSummary = {
	id: string;
	platform: "threads";
	text?: string;
	mediaUrls: Array<string>;
	url: string;
	createdAt?: string;
	raw?: unknown;
};

export type ThreadsPostsListResponse = {
	posts: Array<ThreadsPostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	raw: Array<unknown>;
} | null;

export type ThreadsPostsResponse = {
	success: boolean;
	data: Array<ThreadsPost> | null;
};

export type ThreadsPublishResponse = {
	id: string;
	crossreshare_to_ig_status?: string;
} | null;

export type ThreadsQuoteInput = {
	channelId: string;
	quotePostId: string;
	text?: string;
	mediaIds?: Array<string>;
	linkAttachment?: string;
	publishDelaySec?: number;
};

export type ThreadsQuoteListResponse = {
	success: boolean;
	data: ThreadsRepostsListResponse;
};

export type ThreadsQuoteResponse = {
	success: boolean;
	data: ThreadsPublishResponse;
};

export type ThreadsRepostInput = {
	channelId: string;
	externalPostId: string;
};

export type ThreadsRepostListResponse = {
	success: boolean;
	data: ThreadsRepostsListResponse;
};

export type ThreadsRepostResponse = {
	success: boolean;
	data: ThreadsPublishResponse;
};

export type ThreadsRepostsListResponse = {
	nextCursor?: string | null;
	hasMore?: boolean;
	posts: Array<ThreadsPostSummary>;
	total: number;
	raw: Array<unknown>;
} | null;

export type ThreadsSearchInput = (ThreadsBaseInput & {
	q: string;
});

export type ThreadsSearchResponse = {
	success: boolean;
	data: Array<ThreadsKeywordSearchItem> | null;
};

export type ThreadsThreadWithPoll = {
	id: string;
	poll_attachment: ThreadsPollAttachment;
} | null;

export type ThreadsUnrepostInput = {
	channelId: string;
	externalPostId: string;
};

export type ThreadsUnrepostResponse = {
	success: boolean;
	data: (ThreadsDeleteResult & Record<string, unknown> | null);
};

export type ThreadsUserProfile = {
	username: string;
	name: string;
	profile_picture_url: string;
	is_verified: boolean;
	follower_count: number;
	likes_count: number;
	quotes_count: number;
	respost_count: number;
	views_count: number;
	biography?: string;
} | null;

export type ThreadsUserResponse = {
	success: boolean;
	data: ThreadsUserProfile;
};

export type TiktokAllPostsResponse = {
	success: true;
	data: Array<TiktokBusinessVideo>;
};

export type TiktokBaseInput = {
	channelId: string;
};

export type TiktokBusinessVideo = {
	item_id: string;
	media_type?: "VIDEO" | "PHOTO";
	thumbnail_url?: string;
	share_url?: string;
	embed_url?: string;
	caption?: string;
	create_time?: string;
	video_duration?: number;
	likes?: number;
	comments?: number;
	shares?: number;
	favorites?: number;
	video_views?: number;
	[key: string]: unknown;
};

export type TiktokComment = {
	comment_id: string;
	video_id: string;
	user_id: string;
	unique_identifier: string;
	create_time: string;
	text?: string;
	likes?: number;
	parent_comment_id?: string;
	replies?: number;
	reply_list?: Array<{
		comment_id: string;
		video_id: string;
		user_id: string;
		unique_identifier: string;
		create_time: string;
		text?: string;
		likes?: number;
		parent_comment_id?: string;
		[key: string]: unknown;
	}>;
	[key: string]: unknown;
};

export type TiktokCommentsResponse = {
	success: true;
	data: Array<TiktokComment>;
};

export type TiktokCreateCommentInput = {
	channelId: string;
	externalPostId: string;
	messageData: (CreateComment & unknown);
	isReply?: boolean;
	externalCommentId?: string;
};

export type TiktokCreateCommentResponse = {
	success: true;
	data: {
		comment_id: string;
		parent_comment_id?: string;
		video_id?: string;
		create_time?: string;
		text?: string;
		unique_identifier?: string;
		user_id?: string;
		image_url?: string;
		[key: string]: unknown;
	};
};

export type TiktokDeleteCommentInput = {
	channelId: string;
	externalCommentId: string;
};

export type TiktokDeleteCommentResponse = {
	success: true;
};

export type TiktokDeletePostsInput = {
	channelId: string;
	postIds: Array<string>;
};

export type TiktokDeletePostsResponse = {
	success: true;
};

export type TiktokHashtagMentionedPost = {
	item_id: string;
	create_time: string;
	video_link: string;
	caption: string;
	likes: number;
	comments: number;
	shares: number;
	thumbnail_url: string;
	matched_hashtags: Array<string>;
};

export type TiktokHashtagMentionedPostsResponse = {
	code: 0;
	message: string;
	request_id: string;
	data: {
		videos: Array<TiktokHashtagMentionedPost>;
		cursor?: number;
		has_more: boolean;
	};
	success: true;
};

export type TiktokHashtagSuggestion = {
	name: string;
	view_count: number;
};

export type TiktokHashtagSuggestionsInput = {
	channelId: string;
	keyword: string;
};

export type TiktokHashtagSuggestionsResponse = {
	code: 0;
	message: string;
	request_id: string;
	data: {
		suggestions: Array<TiktokHashtagSuggestion>;
	};
	success: true;
};

export type TiktokHashtagValidInput = {
	channelId: string;
	username: string;
};

export type TiktokListAllPostsInput = {
	channelId: string;
	maxVideos?: number;
};

export type TiktokListCommentsInput = {
	channelId: string;
	videoId: string;
	maxComments?: number;
};

export type TiktokListPostsInput = {
	channelId: string;
	postIds?: Array<string>;
	limit?: number;
	cursor?: string;
};

export type TiktokMeResponse = {
	code: 0;
	message: string;
	request_id: string;
	data: TiktokProfile;
	success: true;
};

export type TiktokMentionKeywordsResponse = {
	code: 0;
	message: string;
	request_id: string;
	data: {
		results: Array<TiktokTopMentionKeyword>;
	};
	success: true;
};

export type TiktokMentionedPost = {
	item_id: string;
	create_time: string;
	video_link: string;
	caption: string;
	likes: number;
	comments: number;
	shares: number;
	thumbnail_url: string;
	views?: number | null;
	reach?: number | null;
	creator_handle_name: string;
};

export type TiktokMentionedPostInput = {
	channelId: string;
	item_id: string;
};

export type TiktokMentionedPostResponse = {
	code: 0;
	message: string;
	request_id: string;
	data: {
		video: TiktokMentionedPost;
	};
	success: true;
};

export type TiktokMentionedPostsResponse = {
	code: 0;
	message: string;
	request_id: string;
	data: {
		videos: Array<TiktokMentionedPost>;
		cursor?: number;
		has_more: boolean;
	};
	success: true;
};

export type TiktokMentionsInput = {
	channelId: string;
};

export type TiktokMusicDetailsInput = {
	channelId: string;
	countryCode?: string;
	trackId: string;
};

export type TiktokMusicDetailsResponse = {
	success: boolean;
	data: {
		countryCode: string;
		total: number;
		nextOffset: number | null;
		partial: boolean;
		refreshing: boolean;
		items: Array<{
			trackId: string;
			title: string;
			artist: string;
			artwork?: string;
			genres: Array<string>;
			rank?: number;
			clips: Array<{
				clipId: string;
				kind: "full" | "trending";
				previewUrl: string;
				durationMs: number;
			}>;
		}>;
	} | null;
};

export type TiktokMusicResolveUrlInput = {
	channelId: string;
	countryCode?: string;
	url: string;
};

export type TiktokMusicResolveUrlResponse = {
	success: boolean;
	data: {
		countryCode: string;
		total: number;
		nextOffset: number | null;
		partial: boolean;
		refreshing: boolean;
		items: Array<{
			trackId: string;
			title: string;
			artist: string;
			artwork?: string;
			genres: Array<string>;
			rank?: number;
			clips: Array<{
				clipId: string;
				kind: "full" | "trending";
				previewUrl: string;
				durationMs: number;
			}>;
		}>;
	} | null;
};

export type TiktokMusicSearchInput = {
	channelId: string;
	countryCode?: string;
	limit?: number;
	offset?: number;
	genre?: "ALL" | "ROCK" | "POP" | "LATIN" | "METAL" | "ELECTRONIC" | "HIP_HOP/RAP" | "ALTERNATIVE/INDIE" | "FOLK" | "R&B/SOUL" | "COUNTRY" | "CLASSICAL" | "JAZZ" | "REGGAE" | "CHILDHOOD" | "BLUES" | "EASY_LISTENING" | "NEW_AGE" | "WORLD_MUSIC" | "EXPERIMENTAL" | "DEVOTIONAL" | "CHINESE_TRADITION" | "8_BIT" | "A_CAPPELLA" | "AFRO-POP" | "ALTERNATIVE_HIP_HOP" | "ALTERNATIVE_ROCK" | "AMBIENT" | "ARABIC_POP" | "BASS_HOUSE" | "BGM" | "BOOMBAP" | "BOSSA_NOVA" | "BRAZILIAN_FUNK_STYLE" | "BUDDHIST_MUSIC" | "CANTOPOP" | "CELTIC_POP" | "CHAMBER_MUSIC" | "CHILL_BEATS" | "CHILLOUT" | "CHINESE_FOLK" | "CHINESE_OPERA" | "CHINESE_POP" | "CHINESE_STYLE" | "CHINOISERIE_ELECTRONIC" | "CHINOISERIE_RAP" | "CHRISTIAN_MUSIC" | "CONTEMPORARY_R&B" | "COUNTRY_POP" | "DANCE_POP" | "DISCO" | "DJ" | "DRUM&BASS" | "DUBSTEP" | "EDM" | "EDM_TRAP" | "ELECTRO_POP" | "EPIC" | "FOLK_POP" | "FUNK" | "FUTURE_BASS" | "GOSPEL" | "GUFENG_MUSIC" | "HARD_ROCK" | "HIP_HOUSE" | "HOLIDAY_MUSIC" | "HOUSE" | "INDIAN_POP" | "INDIE_FOLK" | "INDIE_POP" | "INDIE_ROCK" | "INSTRUMENTAL_HIP_HOP" | "INSTRUMENTAL_ROCK" | "IRISH_FOLK" | "J_ROCK" | "JAPANESE_TRADITIONAL_MUSIC" | "JAZZ_FUSION" | "JAZZ_HIP_HOP" | "JAZZ_POP" | "J-POP" | "K-POP" | "LATIN_POP" | "LO-FI" | "MC" | "NOISE" | "OLD_SCHOOL" | "OTHERS" | "POP_RAP" | "POP_ROCK" | "POP_SOUL" | "PSYCHEDELIC_ROCK" | "PUNK" | "R&B_RAP" | "REGGAETON" | "RUSSIAN_POP" | "SERTANEJO" | "SON_CUBANO" | "SOUL" | "SOUNDTRACK" | "SYMPHONY" | "SYNTH_POP" | "TANGO" | "TECHNO" | "TEEN_POP" | "TRADITIONAL_CHINESE_FOLK" | "TRANCE" | "TRAP_RAP" | "TRIP_HOP" | "TROPICAL_HOUSE" | "TURKISH_POP";
	q?: string;
};

export type TiktokMusicSearchResponse = {
	success: boolean;
	data: {
		countryCode: string;
		total: number;
		nextOffset: number | null;
		partial: boolean;
		refreshing: boolean;
		items: Array<{
			trackId: string;
			title: string;
			artist: string;
			artwork?: string;
			genres: Array<string>;
			rank?: number;
			clips: Array<{
				clipId: string;
				kind: "full" | "trending";
				previewUrl: string;
				durationMs: number;
			}>;
		}>;
	} | null;
};

export type TiktokMusicTrendingInput = {
	channelId: string;
	countryCode?: string;
	limit?: number;
	offset?: number;
	genre?: "ALL" | "ROCK" | "POP" | "LATIN" | "METAL" | "ELECTRONIC" | "HIP_HOP/RAP" | "ALTERNATIVE/INDIE" | "FOLK" | "R&B/SOUL" | "COUNTRY" | "CLASSICAL" | "JAZZ" | "REGGAE" | "CHILDHOOD" | "BLUES" | "EASY_LISTENING" | "NEW_AGE" | "WORLD_MUSIC" | "EXPERIMENTAL" | "DEVOTIONAL" | "CHINESE_TRADITION" | "8_BIT" | "A_CAPPELLA" | "AFRO-POP" | "ALTERNATIVE_HIP_HOP" | "ALTERNATIVE_ROCK" | "AMBIENT" | "ARABIC_POP" | "BASS_HOUSE" | "BGM" | "BOOMBAP" | "BOSSA_NOVA" | "BRAZILIAN_FUNK_STYLE" | "BUDDHIST_MUSIC" | "CANTOPOP" | "CELTIC_POP" | "CHAMBER_MUSIC" | "CHILL_BEATS" | "CHILLOUT" | "CHINESE_FOLK" | "CHINESE_OPERA" | "CHINESE_POP" | "CHINESE_STYLE" | "CHINOISERIE_ELECTRONIC" | "CHINOISERIE_RAP" | "CHRISTIAN_MUSIC" | "CONTEMPORARY_R&B" | "COUNTRY_POP" | "DANCE_POP" | "DISCO" | "DJ" | "DRUM&BASS" | "DUBSTEP" | "EDM" | "EDM_TRAP" | "ELECTRO_POP" | "EPIC" | "FOLK_POP" | "FUNK" | "FUTURE_BASS" | "GOSPEL" | "GUFENG_MUSIC" | "HARD_ROCK" | "HIP_HOUSE" | "HOLIDAY_MUSIC" | "HOUSE" | "INDIAN_POP" | "INDIE_FOLK" | "INDIE_POP" | "INDIE_ROCK" | "INSTRUMENTAL_HIP_HOP" | "INSTRUMENTAL_ROCK" | "IRISH_FOLK" | "J_ROCK" | "JAPANESE_TRADITIONAL_MUSIC" | "JAZZ_FUSION" | "JAZZ_HIP_HOP" | "JAZZ_POP" | "J-POP" | "K-POP" | "LATIN_POP" | "LO-FI" | "MC" | "NOISE" | "OLD_SCHOOL" | "OTHERS" | "POP_RAP" | "POP_ROCK" | "POP_SOUL" | "PSYCHEDELIC_ROCK" | "PUNK" | "R&B_RAP" | "REGGAETON" | "RUSSIAN_POP" | "SERTANEJO" | "SON_CUBANO" | "SOUL" | "SOUNDTRACK" | "SYMPHONY" | "SYNTH_POP" | "TANGO" | "TECHNO" | "TEEN_POP" | "TRADITIONAL_CHINESE_FOLK" | "TRANCE" | "TRAP_RAP" | "TRIP_HOP" | "TROPICAL_HOUSE" | "TURKISH_POP";
	dateRange?: "7DAY" | "30DAY" | "1DAY" | "90DAY";
};

export type TiktokMusicTrendingResponse = {
	success: boolean;
	data: {
		countryCode: string;
		total: number;
		nextOffset: number | null;
		partial: boolean;
		refreshing: boolean;
		items: Array<{
			trackId: string;
			title: string;
			artist: string;
			artwork?: string;
			genres: Array<string>;
			rank?: number;
			clips: Array<{
				clipId: string;
				kind: "full" | "trending";
				previewUrl: string;
				durationMs: number;
			}>;
		}>;
	} | null;
};

export type TiktokMusicVideosInput = {
	channelId: string;
	countryCode?: string;
	trackId: string;
};

export type TiktokMusicVideosResponse = {
	success: boolean;
	data: {
		videos: Array<{
			videoId: string;
			shareUrl: string;
			embedUrl?: string;
		}>;
	} | null;
};

export type TiktokPostListResponse = {
	data: TiktokPostsListResponse;
	status: 200;
	success: true;
};

export type TiktokPostSummary = {
	id: string;
	platform: "tiktok";
	text?: string;
	mediaUrls: Array<string>;
	url?: string;
	createdAt?: string;
	raw: TiktokBusinessVideo;
};

export type TiktokPostsListResponse = {
	posts: Array<TiktokPostSummary>;
	nextCursor?: number;
	hasMore?: boolean;
	total: number;
	raw: Array<TiktokBusinessVideo>;
};

export type TiktokProfile = {
	is_business_account?: boolean;
	profile_image?: string;
	username: string;
	display_name?: string;
	bio_description?: string;
	profile_deep_link?: string;
	profile_embed_link?: string;
	profile_urls?: Array<string>;
	url?: string;
	followers_count?: number;
	is_verified?: boolean;
	following_count?: number;
	total_likes?: number;
	videos_count?: number;
	[key: string]: unknown;
};

export type TiktokTopMentionKeyword = {
	word: string;
	count: number;
};

export type TiktokValidHashtag = {
	hashtag: string;
	post_count: number;
	like_count: number;
	mention_post_rank: number;
};

export type TiktokValidHashtagsResponse = {
	code: 0;
	message: string;
	request_id: string;
	data: {
		hashtag_list: Array<TiktokValidHashtag>;
	};
	success: true;
};

export type TwitterBaseInput = {
	channelId: string;
};

export type TwitterConversationMessagesInput = {
	channelId: string;
	chatId: string;
	paginationToken?: string;
};

export type TwitterConversationsByUserInput = {
	channelId: string;
	userId: string;
	paginationToken?: string;
};

export type TwitterConversationsByUserResponse = {
	success: true;
	data: Array<TwitterDmEvent>;
	partial?: true;
	warnings?: Array<{
		index?: number;
		code: string;
	}>;
};

export type TwitterConversationsResponse = {
	success: true;
	data: Array<TwitterDmEvent>;
	partial?: true;
	warnings?: Array<{
		index?: number;
		code: string;
	}>;
};

export type TwitterCreateCommentInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
};

export type TwitterCreateCommentResponse = {
	success: boolean;
	data: TwitterTweetCreateResult;
};

export type TwitterDeleteCommentInput = {
	channelId: string;
	externalCommentId: string;
	externalPostId?: string;
};

export type TwitterDeleteCommentResponse = {
	success: boolean;
	data: string | null;
};

export type TwitterDeletePostsInput = {
	channelId: string;
	tweetIds: (string | Array<string>);
};

export type TwitterDeletePostsResponse = {
	success: boolean;
	data: Array<{
		status: 200;
		data: string;
		message: string;
	}> | null;
};

export type TwitterDmEvent = {
	id: string;
	text?: string;
	created_at?: string;
	sender_id?: string;
	dm_conversation_id?: string;
	participant_ids?: Array<string>;
	attachments?: {
		media_keys?: Array<string>;
	};
	[key: string]: unknown;
};

export type TwitterDmMessagesResult = {
	data: Array<TwitterDmEvent>;
	success: true;
	unifiedMessages?: Array<TwitterUnifiedMessage>;
	message?: string;
	status?: number;
};

export type TwitterDmSendResult = ({
	dm_event_id: string;
	dm_conversation_id?: string;
	[key: string]: unknown;
} | {
	success: true;
	[key: string]: unknown;
} | {
	message_id: string;
	[key: string]: unknown;
} | {
	id: string;
	[key: string]: unknown;
} | {
	data: ({
		dm_event_id: string;
		dm_conversation_id?: string;
		[key: string]: unknown;
	} | {
		success: true;
		[key: string]: unknown;
	} | {
		message_id: string;
		[key: string]: unknown;
	} | {
		id: string;
		[key: string]: unknown;
	});
	[key: string]: unknown;
} | null);

export type TwitterGetPostsInput = {
	channelId: string;
	tweetId: (string | Array<string>);
};

export type TwitterGetUserInput = {
	channelId: string;
	userId: string;
	isUsername?: boolean;
};

export type TwitterLikeResponse = {
	success: boolean;
	data: string | null;
};

export type TwitterListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type TwitterMeResponse = {
	success: boolean;
	data: {
		data: TwitterUser;
		[key: string]: unknown;
	} | null;
};

export type TwitterMessagesResponse = {
	success: true;
	data: TwitterDmMessagesResult;
	partial?: true;
	warnings?: Array<{
		index?: number;
		code: string;
	}>;
};

export type TwitterPaginationInput = {
	channelId: string;
	paginationToken?: string;
};

export type TwitterPostListResponse = {
	success: true;
	data: {
		posts: Array<{
			id: string;
			platform: "twitter";
			text?: string;
			mediaUrls: Array<string>;
			url: string;
			createdAt?: string;
			thumbnailUrl?: string;
			raw: TwitterTweet;
		}>;
		nextCursor?: string;
		hasMore: boolean;
		total: number;
		raw: {
			data: Array<TwitterTweet>;
			includes?: {
				media?: Array<Record<string, unknown>>;
				polls?: Array<Record<string, unknown>>;
				users?: Array<TwitterUser>;
				tweets?: Array<TwitterTweet>;
			};
		};
	};
	partial?: true;
	warnings?: Array<{
		index?: number;
		code: string;
	}>;
};

export type TwitterPostResponse = {
	success: true;
	data: Array<TwitterTweetWithIncludes>;
	partial?: true;
	warnings?: Array<{
		index?: number;
		code: string;
	}>;
};

export type TwitterRepostResponse = {
	success: boolean;
	data: string | null;
};

export type TwitterSendMessageInput = {
	channelId: string;
	chatId: string;
	messageData: (CreateMessage & unknown);
	forceEncrypted?: boolean;
	forceStandard?: boolean;
};

export type TwitterSendMessageResponse = {
	success: boolean;
	data: TwitterDmSendResult;
};

export type TwitterTimelineResponse = {
	data: Array<TwitterTweet>;
	includes?: {
		media?: Array<Record<string, unknown>>;
		polls?: Array<Record<string, unknown>>;
		users?: Array<TwitterUser>;
		tweets?: Array<TwitterTweet>;
	};
	meta?: {
		result_count?: number;
		next_token?: string;
		previous_token?: string;
		[key: string]: unknown;
	};
	rateLimit?: Record<string, unknown>;
	message: string;
	status: number;
	success: boolean;
} | null;

export type TwitterTweet = {
	id: string;
	text?: string;
	author_id?: string;
	created_at?: string;
	attachments?: {
		media_keys?: Array<string>;
		poll_ids?: Array<string>;
	};
	public_metrics?: {
		retweet_count?: number;
		reply_count?: number;
		like_count?: number;
		quote_count?: number;
		impression_count?: number;
	};
	organic_metrics?: Record<string, number>;
	entities?: Record<string, unknown>;
	[key: string]: unknown;
};

export type TwitterTweetActionInput = {
	channelId: string;
	tweetId: string;
};

export type TwitterTweetCreateResult = {
	id: string;
	text?: string;
	[key: string]: unknown;
} | null;

export type TwitterTweetWithIncludes = {
	tweet: TwitterTweet;
	media?: Array<Record<string, unknown>>;
	poll?: Array<Record<string, unknown>>;
};

export type TwitterUnifiedMessage = Record<string, unknown>;

export type TwitterUnlikeResponse = {
	success: boolean;
	data: string | null;
};

export type TwitterUnrepostResponse = {
	success: boolean;
	data: string | null;
};

export type TwitterUser = {
	id: string;
	name?: string;
	username?: string;
	created_at?: string;
	description?: string;
	profile_image_url?: string;
	url?: string;
	verified?: boolean;
	protected?: boolean;
	public_metrics?: {
		followers_count?: number;
		following_count?: number;
		tweet_count?: number;
		listed_count?: number;
		like_count?: number;
	};
	[key: string]: unknown;
};

export type TwitterUserResponse = {
	success: boolean;
	data: (TwitterUser & Record<string, unknown> | null);
};

export type UnlikeItem = {
	inboxItemId?: string;
	externalCommentId?: string;
	externalPostId?: string;
	commentId?: string | null;
	syncToPlatform?: boolean;
};

export type UpdateArchivedStatus = {
	inboxItemId: string;
	isArchived?: boolean;
};

export type UpdateKeywordInput = {
	name?: string;
	query?: string;
	negativeKeywords?: Array<string>;
	platforms?: Array<"TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK">;
	color?: string;
	isActive?: boolean;
};

export type UpdatePinStatus = {
	inboxItemId: string;
	isPinned?: boolean;
};

export type UpdatePriorityStatus = {
	inboxItemId: string;
	priority: "LOW" | "NORMAL" | "MEDIUM" | "HIGH" | "URGENT";
};

export type UpdateTag = {
	id: string;
	name?: string;
	color?: string;
};

export type UpdateTagOnItem = {
	tagId: string;
	action: "add" | "remove";
	item: {
		id: string;
		type: "inboxItem" | "conversation" | "post" | "workflow" | "media";
		channelId?: string;
		platform?: string;
		externalId?: string;
		participants?: unknown;
		snippet?: string | null;
		lastMessageAt?: (string | string | number);
		unread?: boolean;
	};
};

export type UpdateWorkflow = {
	id: string;
	name?: string;
	description?: string;
	definition?: Record<string, unknown>;
};

export type UploadMedia = {
	filename: string;
	contentType: string;
	extension: string;
	sessionId: string;
	id?: string;
	bytes: number;
	folder?: string;
	meta?: UppyMediaMeta;
};

export type UploadMediaResponse = {
	url: string;
	key: string;
	method: "PUT";
	headers: {
		"If-None-Match": "*";
		"Content-Type": string;
	};
	expiresIn: number;
	maxSize: number;
	mediaId: string;
};

export type UppyMediaMeta = ({
	relativePath?: string | null;
	name?: string | null;
	type?: string | null;
	isVideo?: boolean;
	videoUrl?: string | null;
	duration?: number | null;
	altText?: string | null;
	previewId?: string | null;
	coverId?: string | null;
	isPreview?: boolean | null;
	isCover?: boolean | null;
	order?: number | null;
	parentId?: string | null;
	fromFansly?: boolean | null;
	sourceChannelId?: string;
	bundleId?: string | null;
	isPaid?: boolean | null;
	title?: string | null;
	caption?: string | null;
	linksTo?: string | null;
	isNsfw?: boolean | null;
	forChildPostId?: string | null;
	externalId?: string | null;
	source?: "ONLYFANS" | "FANSLY" | "FANVUE" | "POSTTU" | null;
	fileType?: "image" | "video" | "audio" | "document" | "archive" | "other";
} & Record<string, unknown>);

export type UpsertWorkflowStep = {
	workflowId?: string;
	stepId?: string;
	name: string;
	displayName: string;
	settings?: Record<string, unknown>;
	parentStepId?: string | null;
	branchId?: string | null;
	afterStepId?: string | null;
	previousStepId?: string | null;
	canvasPosition?: {
		x: number;
		y: number;
	} | null;
};

export type WorkflowActivateResponse = {
	id: string;
	isActive: boolean;
	message?: string;
};

export type WorkflowCancelResponse = {
	runId: string;
	status: string;
	message?: string;
};

export type WorkflowConnectionsResponse = {
	data: Array<{
		id: string;
		pieceName: string;
		name: string;
		status?: string;
		createdAt?: (string | string);
	}>;
	success?: boolean;
};

export type WorkflowCount = {
	steps: number;
	runs: number;
};

export type WorkflowCreateResponse = {
	id: string;
	name: string;
	description: string | null;
	isActive: boolean;
	createdAt: string;
};

export type WorkflowDeleteResponse = {
	success: boolean;
	message?: string;
};

export type WorkflowGetResponse = (WorkflowListItem & {
	steps?: Array<WorkflowStep>;
});

export type WorkflowListItem = {
	id: string;
	name: string;
	description: string | null;
	isActive: boolean;
	definition: Record<string, unknown> | null;
	createdAt: string;
	updatedAt: string;
	trigger: WorkflowTrigger;
	_count?: WorkflowCount;
	tags?: Array<WorkflowTag>;
};

export type WorkflowListResponse = {
	workflows: Array<WorkflowListItem>;
	nextCursor?: string | null;
};

export type WorkflowRun = {
	id: string;
	status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "PAUSED" | "CANCELED";
	startedAt?: string | null;
	completedAt?: string | null;
	workflowId: string;
	workflowName?: string;
	input?: Record<string, unknown>;
	output?: Record<string, unknown>;
	error?: string | null;
};

export type WorkflowRunDetails = (WorkflowRun & {
	logs?: Array<WorkflowRunLog>;
});

export type WorkflowRunLog = {
	id: string;
	stepId: string;
	stepName: string;
	status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "PAUSED" | "CANCELED";
	message?: string;
	output?: unknown;
	error?: string | null;
	timestamp: string;
};

export type WorkflowRunsListResponse = {
	runs: Array<WorkflowRun>;
	nextCursor?: string | null;
};

export type WorkflowStep = {
	id: string;
	name: string;
	displayName: string;
	settings: Record<string, unknown>;
	parentStepId?: string | null;
	branchId?: string | null;
	previousStepId?: string | null;
	isSkipped: boolean;
	canvasPosition?: {
		x: number;
		y: number;
	} | null;
};

export type WorkflowStepResponse = {
	success: true;
	data: WorkflowStep;
};

export type WorkflowTag = {
	id: string;
	name: string;
	color: string;
};

export type WorkflowTestRunResponse = {
	success: true;
	data: {
		runId: string;
		status: "started" | "queued";
	};
};

export type WorkflowTrigger = {
	id: string;
	name: string;
	displayName: string;
	settings: Record<string, unknown>;
	cronExpression?: string | null;
} | null;

export type WorkflowTriggerResponse = (WorkflowTrigger & {
	workflowId: string;
});

export type WorkflowUpdateResponse = {
	id: string;
	name: string;
	description: string | null;
	isActive: boolean;
	createdAt: string;
};

export type WorkflowWebhookUrlResponse = {
	data: {
		workflowId: string;
		webhookUrl: string;
		triggerType: string;
	};
	success?: boolean;
};

export type YoutubeBaseInput = {
	channelId: string;
};

export type YoutubeChannel = {
	id?: string;
	snippet?: {
		title?: string;
		description?: string;
		customUrl?: string;
		publishedAt?: string;
		country?: string;
		defaultAvatarUrl?: string;
		thumbnails?: Record<string, {
			url?: string;
			width?: number;
			height?: number;
		}>;
		localized?: {
			title?: string;
			description?: string;
		};
	};
	statistics?: {
		viewCount?: string;
		subscriberCount?: string;
		hiddenSubscriberCount?: boolean;
		videoCount?: string;
	};
	contentDetails?: {
		relatedPlaylists?: {
			likes?: string;
			uploads?: string;
		};
	};
	[key: string]: unknown;
};

export type YoutubeComment = {
	id: string;
	snippet: {
		authorDisplayName: string;
		authorProfileImageUrl: string;
		authorChannelUrl: string;
		authorChannelId: {
			value: string;
		};
		channelId: string;
		videoId: string;
		textDisplay: string;
		textOriginal: string;
		parentId: string;
		canRate: boolean;
		viewerRating: string;
		likeCount: number;
		publishedAt: string;
		updatedAt: string;
	};
};

export type YoutubeCommentThread = {
	id: string;
	snippet: {
		channelId: string;
		videoId: string;
		topLevelComment: YoutubeComment;
		canReply: boolean;
		totalReplyCount: number;
		isPublic: boolean;
	};
	repliesIncomplete?: boolean;
	replies?: {
		comments: Array<YoutubeComment>;
	};
};

export type YoutubeCommentsListResponse = {
	items: Array<YoutubeCommentThread>;
	nextPageToken?: string;
	pageInfo?: {
		totalResults?: number;
		resultsPerPage?: number;
	};
} | null;

export type YoutubeCommentsResponse = {
	success: boolean;
	data: YoutubeCommentsListResponse;
};

export type YoutubeCreateCommentInput = {
	channelId: string;
	externalCommentId?: string;
	externalPostId?: string;
	messageData: (CreateComment & unknown);
	isReply?: boolean;
};

export type YoutubeCreateCommentResponse = {
	success: boolean;
	data: ({
		id: string;
		snippet: {
			channelId?: string;
			videoId?: string;
			topLevelComment: {
				id: string;
				snippet?: {
					authorDisplayName?: string;
					authorProfileImageUrl?: string;
					authorChannelUrl?: string;
					authorChannelId?: {
						value: string;
					};
					channelId?: string;
					videoId?: string;
					textDisplay?: string;
					textOriginal?: string;
					parentId?: string;
					canRate?: boolean;
					viewerRating?: string;
					likeCount?: number;
					publishedAt?: string;
					updatedAt?: string;
					[key: string]: unknown;
				};
				[key: string]: unknown;
			};
			canReply?: boolean;
			totalReplyCount?: number;
			isPublic?: boolean;
			[key: string]: unknown;
		};
		[key: string]: unknown;
	} | {
		id: string;
		snippet?: {
			authorDisplayName?: string;
			authorProfileImageUrl?: string;
			authorChannelUrl?: string;
			authorChannelId?: {
				value: string;
			};
			channelId?: string;
			videoId?: string;
			textDisplay?: string;
			textOriginal?: string;
			parentId?: string;
			canRate?: boolean;
			viewerRating?: string;
			likeCount?: number;
			publishedAt?: string;
			updatedAt?: string;
			[key: string]: unknown;
		};
		[key: string]: unknown;
	} | null);
};

export type YoutubeDeleteCommentInput = {
	channelId: string;
	externalCommentId: string;
};

export type YoutubeDeleteCommentResponse = {
	success: boolean;
	data: {
		success: boolean;
		id?: string;
	} | null;
};

export type YoutubeDeletePostsInput = {
	channelId: string;
	postIds: Array<string>;
};

export type YoutubeDeletePostsResponse = {
	success: boolean;
	data: Array<YoutubeDeletePostsResult> | null;
};

export type YoutubeDeletePostsResult = {
	status: boolean;
	id: string;
	index?: number;
	channelId?: string;
	localId?: string;
	localSuccess?: boolean;
	outcome?: "deleted" | "failed" | "unconfirmed";
	httpStatus?: number;
	code?: string;
	providerReason?: string;
	providerStatus?: number;
	providerCode?: number;
	retryAfterSeconds?: number;
};

export type YoutubeGetCommentsInput = {
	channelId: string;
	videoId?: string;
	allThreadsRelatedToChannelId?: string;
	id?: string;
	maxResults?: number;
	order?: "time" | "relevance";
	searchTerms?: string;
	pageToken?: string;
	textFormat?: "html" | "plainText";
};

export type YoutubeGetPostInput = {
	channelId: string;
	externalPostId: string;
};

export type YoutubeListPostsInput = {
	channelId: string;
	limit?: number;
	cursor?: string;
};

export type YoutubeMeResponse = {
	success: boolean;
	data: Array<YoutubeChannel> | null;
};

export type YoutubeMediaUploadResult = {
	success: boolean;
	etag?: string;
	items?: Array<Record<string, {
		url?: string;
		width?: number;
		height?: number;
	}>>;
} | null;

export type YoutubePostListResponse = {
	success: boolean;
	data: YoutubePostsListResponse;
};

export type YoutubePostResponse = {
	success: boolean;
	data: YoutubeVideo;
};

export type YoutubePostSummary = {
	id: string;
	platform: "youtube";
	title?: string;
	text?: string;
	mediaUrls: Array<string>;
	url: string;
	createdAt?: string;
	thumbnailUrl?: string;
	isVideo?: boolean;
	raw?: unknown;
};

export type YoutubePostsListResponse = {
	posts: Array<YoutubePostSummary>;
	nextCursor?: string | null;
	hasMore: boolean;
	total?: number;
	pageInfo?: {
		totalResults?: number | null;
		resultsPerPage?: number | null;
	};
	raw: Array<unknown>;
} | null;

export type YoutubeUploadMediaInput = {
	channelId: string;
	mediaId: string;
	videoId: string;
	mediaName?: string;
	mediaType: "IMAGE";
};

export type YoutubeUploadMediaResponse = {
	success: boolean;
	data: YoutubeMediaUploadResult;
};

export type YoutubeVideo = {
	id: string;
	postUrl: string;
	channelTitle: string;
	created: string;
	description: string;
	privacyStatus?: string;
	madeForKids?: boolean;
	publishedAt: string;
	tags: Array<string>;
	thumbnailUrl: string;
	title: string;
	analytics: {
		averageViewDuration?: number;
		averageViewPercentage?: number;
		comments?: number;
		dislikes?: number;
		estimatedMinutesWatched?: number;
		likes?: number;
		subscribersGained?: number;
		subscribersLost?: number;
		videosAddedToPlaylists?: number;
		views?: number;
	};
} | null;

export type amazonShopScrapeResponse = {
	success: boolean;
	data?: unknown;
};

export type appleMusicScrapeAlbumResponse = {
	success: boolean;
	data?: unknown;
};

export type appleMusicScrapeArtistResponse = {
	success: boolean;
	data?: unknown;
};

export type appleMusicScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type appleMusicScrapeTrackResponse = {
	success: boolean;
	data?: unknown;
};

export type blueskyScrapePostResponse = {
	success: boolean;
	data?: unknown;
};

export type blueskyScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type blueskyScrapeUserPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookAdLibraryScrapeFacebookAdLibraryAdResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookAdLibraryScrapeFacebookAdLibraryAdTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookAdLibraryScrapeFacebookAdLibraryCompanyAdsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookAdLibraryScrapeFacebookAdLibrarySearchAdsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookAdLibraryScrapeFacebookAdLibrarySearchCompaniesResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookEventsScrapeFacebookEventDetailsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookEventsScrapeResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookEventsScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookMarketplaceScrapeItemResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookMarketplaceScrapeLocationSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookMarketplaceScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapeGroupPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapePostCommentRepliesResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapePostCommentsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapePostResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapePostTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapeProfileEventsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapeProfilePhotosResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapeProfilePostsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapeProfileReelsResponse = {
	success: boolean;
	data?: unknown;
};

export type facebookScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeRepositoryResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeTrendingDevelopersResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeTrendingRepositoriesResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeUserActivityResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeUserContributionsResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeUserFollowersResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeUserFollowingResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeUserPullRequestsResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeUserRepositoriesResponse = {
	success: boolean;
	data?: unknown;
};

export type githubScrapeUserResponse = {
	success: boolean;
	data?: unknown;
};

export type googleAdLibraryScrapeGoogleAdLibraryAdvertisersSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type googleAdLibraryScrapeGoogleAdResponse = {
	success: boolean;
	data?: unknown;
};

export type googleAdLibraryScrapeGoogleCompanyAdsResponse = {
	success: boolean;
	data?: unknown;
};

export type googleScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeAudioReelsResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeBasicProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeMediaTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapePostCommentsResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapePostResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeReelsSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeReelsTrendingResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeSearchHashtagResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeSearchProfilesResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeUserEmbedResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeUserHighlightDetailResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeUserHighlightsResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeUserPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type instagramScrapeUserReelsResponse = {
	success: boolean;
	data?: unknown;
};

export type kickScrapeClipResponse = {
	success: boolean;
	data?: unknown;
};

export type komiScrapeResponse = {
	success: boolean;
	data?: unknown;
};

export type kwaiScrapePostResponse = {
	success: boolean;
	data?: unknown;
};

export type kwaiScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type kwaiScrapeUserPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type linkbioScrapeResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinAdLibraryScrapeLinkedinAdResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinAdLibraryScrapeLinkedinAdsSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinScrapeCompanyPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinScrapeCompanyResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinScrapePostResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinScrapePostTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type linkedinScrapeSearchPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type linkmeScrapeResponse = {
	success: boolean;
	data?: unknown;
};

export type linktreeScrapeResponse = {
	success: boolean;
	data?: unknown;
};

export type pillarScrapeResponse = {
	success: boolean;
	data?: unknown;
};

export type pinterestScrapeBoardResponse = {
	success: boolean;
	data?: unknown;
};

export type pinterestScrapePinResponse = {
	success: boolean;
	data?: unknown;
};

export type pinterestScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type pinterestScrapeUserBoardsResponse = {
	success: boolean;
	data?: unknown;
};

export type redditScrapePostCommentsResponse = {
	success: boolean;
	data?: unknown;
};

export type redditScrapePostTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type redditScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type redditScrapeSubredditDetailsResponse = {
	success: boolean;
	data?: unknown;
};

export type redditScrapeSubredditResponse = {
	success: boolean;
	data?: unknown;
};

export type redditScrapeSubredditSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type rumbleScrapeChannelVideosResponse = {
	success: boolean;
	data?: unknown;
};

export type rumbleScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type rumbleScrapeVideoCommentsResponse = {
	success: boolean;
	data?: unknown;
};

export type rumbleScrapeVideoResponse = {
	success: boolean;
	data?: unknown;
};

export type rumbleScrapeVideoTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type snapchatScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type snapchatScrapeSpotlightCommentsResponse = {
	success: boolean;
	data?: unknown;
};

export type snapchatScrapeSpotlightResponse = {
	success: boolean;
	data?: unknown;
};

export type soundcloudScrapeArtistResponse = {
	success: boolean;
	data?: unknown;
};

export type soundcloudScrapeArtistTracksResponse = {
	success: boolean;
	data?: unknown;
};

export type soundcloudScrapeTrackResponse = {
	success: boolean;
	data?: unknown;
};

export type spotifyScrapeAlbumResponse = {
	success: boolean;
	data?: unknown;
};

export type spotifyScrapeArtistResponse = {
	success: boolean;
	data?: unknown;
};

export type spotifyScrapePodcastEpisodesResponse = {
	success: boolean;
	data?: unknown;
};

export type spotifyScrapePodcastResponse = {
	success: boolean;
	data?: unknown;
};

export type spotifyScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type spotifyScrapeTrackResponse = {
	success: boolean;
	data?: unknown;
};

export type threadsScrapePostResponse = {
	success: boolean;
	data?: unknown;
};

export type threadsScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type threadsScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type threadsScrapeSearchUsersResponse = {
	success: boolean;
	data?: unknown;
};

export type threadsScrapeUserPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokAdLibraryScrapeAdResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokAdLibraryScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeCreatorsPopularResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeGetTrendingFeedResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeLiveResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeProfileRegionResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeProfileVideosResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeSearchHashtagResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeSearchKeywordResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeSearchSuggestionsResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeSearchTopResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeSearchUsersResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeSongResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeSongVideosResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeUserAudienceResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeUserFollowersResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeUserFollowingResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeUserLiveResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeVideoCommentRepliesResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeVideoCommentsResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeVideoResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokScrapeVideoTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokShopScrapeProductReviewsResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokShopScrapeProductsResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokShopScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokShopScrapeTiktokProductResponse = {
	success: boolean;
	data?: unknown;
};

export type tiktokShopScrapeTiktokUserShowcaseResponse = {
	success: boolean;
	data?: unknown;
};

export type truthSocialScrapeTruthsocialPostResponse = {
	success: boolean;
	data?: unknown;
};

export type truthSocialScrapeTruthsocialProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type truthSocialScrapeTruthsocialUserPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type twitchScrapeClipResponse = {
	success: boolean;
	data?: unknown;
};

export type twitchScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type twitchScrapeUserScheduleResponse = {
	success: boolean;
	data?: unknown;
};

export type twitchScrapeUserVideosResponse = {
	success: boolean;
	data?: unknown;
};

export type twitterScrapeCommunityResponse = {
	success: boolean;
	data?: unknown;
};

export type twitterScrapeCommunityTweetsResponse = {
	success: boolean;
	data?: unknown;
};

export type twitterScrapeProfileResponse = {
	success: boolean;
	data?: unknown;
};

export type twitterScrapeTweetResponse = {
	success: boolean;
	data?: unknown;
};

export type twitterScrapeTweetTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type twitterScrapeUserTweetsResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeChannelCommunityPostsResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeChannelLivesResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeChannelPlaylistsResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeChannelResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeChannelShortsResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeChannelVideosResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeCommunityPostResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapePlaylistResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeSearchHashtagResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeSearchResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeShortsTrendingResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeVideoCommentRepliesResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeVideoCommentsResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeVideoResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeVideoSponsorsResponse = {
	success: boolean;
	data?: unknown;
};

export type youtubeScrapeVideoTranscriptResponse = {
	success: boolean;
	data?: unknown;
};

export type PosttuHttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface PosttuPaths {
	"GET /api/v1/webhooks/messages": {
		query: {
			event: "channel.connected" | "channel.disconnected" | "channel.analytics.updated" | "post.analytics.updated" | "post.publish.scheduled" | "post.publish.approved" | "post.publish.rejected" | "post.publish.success" | "post.publish.retry_scheduled" | "post.publish.failed" | "inbox.comment.created" | "inbox.mention.created" | "inbox.message.created" | "fansly.posts.created" | "fansly.posts.liked" | "fansly.posts.unliked" | "fansly.posts.updated" | "fansly.posts.deleted" | "fansly.media.liked" | "fansly.media.ppv.purchased" | "fansly.media.bundle.purchased" | "fansly.followers.new" | "fansly.followers.removed" | "fansly.messages.received" | "fansly.messages.sent" | "fansly.messages.liked" | "fansly.messages.deleted" | "fansly.users.typing" | "fansly.wallet.balance_updated" | "fansly.tips.received" | "fansly.users.online" | "fansly.users.offline" | "fansly.subscriptions.new" | "fansly.polls.voted" | "fansly.polls.subscribed" | "fansly.polls.unsubscribed" | "fansly.chat.message_received" | "fanvue.followers.new" | "fanvue.messages.received" | "fanvue.messages.sent" | "fanvue.messages.liked" | "fanvue.posts.liked" | "fanvue.posts.commented" | "fanvue.subscriptions.new" | "fanvue.subscriptions.deactivated" | "fanvue.payments.succeeded" | "fanvue.purchases.new" | "onlyfans.transactions.new" | "onlyfans.messages.received" | "onlyfans.messages.sent" | "onlyfans.messages.ppv.unlocked" | "onlyfans.messages.deleted" | "onlyfans.messages.liked" | "onlyfans.chat_queue.updated" | "onlyfans.chat_queue.finished" | "onlyfans.tips.received" | "onlyfans.subscriptions.new" | "onlyfans.subscriptions.renewed" | "onlyfans.posts.liked" | "onlyfans.users.typing" | "onlyfans.users.online" | "onlyfans.users.offline" | "fanvue.disputes.created" | "fanvue.disputes.flagged" | "fanvue.fans.status_changed" | "fanvue.messages.deleted" | "fanvue.messages.read" | "fanvue.payments.failed" | "fanvue.payments.pending" | "fanvue.payouts.paid" | "fanvue.refunds.created" | "fanvue.subscriptions.cancel_at_period_end_changed";
			limit?: number;
		};
		response: {
			success: true;
			data: Array<{
				id: string;
				event: Record<string, unknown>;
			}>;
		};
	};
	"GET /api/v1/webhooks/events": {
		response: {
			success: true;
			data: Array<{
				value: string;
				label: string;
			}>;
		};
	};
	"GET /api/v1/webhooks": {
		query?: {
			limit?: number;
			cursor?: string;
		};
		response: {
			success: true;
			data: {
				items: Array<{
					id: string;
					origin: string;
					description: string;
					events: Array<string> | null;
					disabled: boolean;
					createdAt: string;
					updatedAt: string;
				}>;
				nextCursor: string | null;
			};
		};
	};
	"POST /api/v1/webhooks": {
		body: {
			url: string;
			events: Array<"channel.connected" | "channel.disconnected" | "channel.analytics.updated" | "post.analytics.updated" | "post.publish.scheduled" | "post.publish.approved" | "post.publish.rejected" | "post.publish.success" | "post.publish.retry_scheduled" | "post.publish.failed" | "inbox.comment.created" | "inbox.mention.created" | "inbox.message.created" | "fansly.posts.created" | "fansly.posts.liked" | "fansly.posts.unliked" | "fansly.posts.updated" | "fansly.posts.deleted" | "fansly.media.liked" | "fansly.media.ppv.purchased" | "fansly.media.bundle.purchased" | "fansly.followers.new" | "fansly.followers.removed" | "fansly.messages.received" | "fansly.messages.sent" | "fansly.messages.liked" | "fansly.messages.deleted" | "fansly.users.typing" | "fansly.wallet.balance_updated" | "fansly.tips.received" | "fansly.users.online" | "fansly.users.offline" | "fansly.subscriptions.new" | "fansly.polls.voted" | "fansly.polls.subscribed" | "fansly.polls.unsubscribed" | "fansly.chat.message_received" | "fanvue.followers.new" | "fanvue.messages.received" | "fanvue.messages.sent" | "fanvue.messages.liked" | "fanvue.posts.liked" | "fanvue.posts.commented" | "fanvue.subscriptions.new" | "fanvue.subscriptions.deactivated" | "fanvue.payments.succeeded" | "fanvue.purchases.new" | "onlyfans.transactions.new" | "onlyfans.messages.received" | "onlyfans.messages.sent" | "onlyfans.messages.ppv.unlocked" | "onlyfans.messages.deleted" | "onlyfans.messages.liked" | "onlyfans.chat_queue.updated" | "onlyfans.chat_queue.finished" | "onlyfans.tips.received" | "onlyfans.subscriptions.new" | "onlyfans.subscriptions.renewed" | "onlyfans.posts.liked" | "onlyfans.users.typing" | "onlyfans.users.online" | "onlyfans.users.offline" | "fanvue.disputes.created" | "fanvue.disputes.flagged" | "fanvue.fans.status_changed" | "fanvue.messages.deleted" | "fanvue.messages.read" | "fanvue.payments.failed" | "fanvue.payments.pending" | "fanvue.payouts.paid" | "fanvue.refunds.created" | "fanvue.subscriptions.cancel_at_period_end_changed">;
			description?: string;
			deliveryToken?: (boolean | string);
		};
		response: {
			success: true;
			data: {
				id: string;
				origin: string;
				description: string;
				events: Array<string> | null;
				disabled: boolean;
				createdAt: string;
				updatedAt: string;
				deliveryToken?: string;
			};
		};
	};
	"GET /api/v1/webhooks/{id}": {
		params: {
			id: string;
		};
		response: {
			success: true;
			data: {
				id: string;
				origin: string;
				description: string;
				events: Array<string> | null;
				disabled: boolean;
				createdAt: string;
				updatedAt: string;
			};
		};
	};
	"PATCH /api/v1/webhooks/{id}": {
		params: {
			id: string;
		};
		body?: {
			events?: Array<"channel.connected" | "channel.disconnected" | "channel.analytics.updated" | "post.analytics.updated" | "post.publish.scheduled" | "post.publish.approved" | "post.publish.rejected" | "post.publish.success" | "post.publish.retry_scheduled" | "post.publish.failed" | "inbox.comment.created" | "inbox.mention.created" | "inbox.message.created" | "fansly.posts.created" | "fansly.posts.liked" | "fansly.posts.unliked" | "fansly.posts.updated" | "fansly.posts.deleted" | "fansly.media.liked" | "fansly.media.ppv.purchased" | "fansly.media.bundle.purchased" | "fansly.followers.new" | "fansly.followers.removed" | "fansly.messages.received" | "fansly.messages.sent" | "fansly.messages.liked" | "fansly.messages.deleted" | "fansly.users.typing" | "fansly.wallet.balance_updated" | "fansly.tips.received" | "fansly.users.online" | "fansly.users.offline" | "fansly.subscriptions.new" | "fansly.polls.voted" | "fansly.polls.subscribed" | "fansly.polls.unsubscribed" | "fansly.chat.message_received" | "fanvue.followers.new" | "fanvue.messages.received" | "fanvue.messages.sent" | "fanvue.messages.liked" | "fanvue.posts.liked" | "fanvue.posts.commented" | "fanvue.subscriptions.new" | "fanvue.subscriptions.deactivated" | "fanvue.payments.succeeded" | "fanvue.purchases.new" | "onlyfans.transactions.new" | "onlyfans.messages.received" | "onlyfans.messages.sent" | "onlyfans.messages.ppv.unlocked" | "onlyfans.messages.deleted" | "onlyfans.messages.liked" | "onlyfans.chat_queue.updated" | "onlyfans.chat_queue.finished" | "onlyfans.tips.received" | "onlyfans.subscriptions.new" | "onlyfans.subscriptions.renewed" | "onlyfans.posts.liked" | "onlyfans.users.typing" | "onlyfans.users.online" | "onlyfans.users.offline" | "fanvue.disputes.created" | "fanvue.disputes.flagged" | "fanvue.fans.status_changed" | "fanvue.messages.deleted" | "fanvue.messages.read" | "fanvue.payments.failed" | "fanvue.payments.pending" | "fanvue.payouts.paid" | "fanvue.refunds.created" | "fanvue.subscriptions.cancel_at_period_end_changed">;
			description?: string;
			disabled?: boolean;
		};
		response: {
			success: true;
			data: {
				id: string;
				origin: string;
				description: string;
				events: Array<string> | null;
				disabled: boolean;
				createdAt: string;
				updatedAt: string;
			};
		};
	};
	"DELETE /api/v1/webhooks/{id}": {
		params: {
			id: string;
		};
		response: {
			success: true;
			data: {
				id: string;
			};
		};
	};
	"GET /api/v1/workflow/pieces": {
		query?: {
			category?: string;
			search?: string;
			limit?: number;
			cursor?: number | null;
			offset?: number | null;
			excludeCore?: boolean | null;
			excludeActions?: boolean | null;
			excludeTriggers?: boolean | null;
			excludeNoAuth?: boolean | null;
			includeProps?: boolean | null;
		};
		response: PiecesListResponse;
	};
	"GET /api/v1/workflow/pieces/{pieceName}": {
		params: {
			pieceName: string;
		};
		response: PieceDetailsResponse;
	};
	"GET /api/v1/workflow/connections": {
		query?: {
			pieceNames?: Array<string>;
		};
		response: WorkflowConnectionsResponse;
	};
	"GET /api/v1/workflow": {
		query?: {
			limit?: number;
			cursor?: string;
			isActive?: boolean | null;
		};
		response: WorkflowListResponse;
	};
	"POST /api/v1/workflow": {
		body: CreateWorkflow;
		response: WorkflowCreateResponse;
	};
	"GET /api/v1/workflow/{id}": {
		params: {
			id: string;
		};
		response: WorkflowGetResponse;
	};
	"PATCH /api/v1/workflow/{id}": {
		params: {
			id: string;
		};
		body: UpdateWorkflow;
		response: WorkflowUpdateResponse;
	};
	"DELETE /api/v1/workflow/{id}": {
		params: {
			id: string;
		};
		response: WorkflowDeleteResponse;
	};
	"POST /api/v1/workflow/{id}/publish": {
		params: {
			id: string;
		};
		body?: {
			note?: string;
		};
		response: PublishWorkflowResponse;
	};
	"POST /api/v1/workflow/{id}/active": {
		params: {
			id: string;
		};
		body: SetWorkflowActive;
		response: WorkflowActivateResponse;
	};
	"GET /api/v1/workflow/{id}/webhook": {
		params: {
			id: string;
		};
		response: WorkflowWebhookUrlResponse;
	};
	"POST /api/v1/workflow/{id}/trigger": {
		params: {
			id: string;
		};
		body: SetWorkflowTrigger;
		response: WorkflowTriggerResponse;
	};
	"POST /api/v1/workflow/{id}/step": {
		params: {
			id: string;
		};
		body: UpsertWorkflowStep;
		response: WorkflowStepResponse;
	};
	"DELETE /api/v1/workflow/{id}/step/{stepId}": {
		params: {
			workflowId: string;
			stepId: string;
		};
		response: {
			success: true;
		};
	};
	"POST /api/v1/workflow/{id}/test": {
		params: {
			id: string;
		};
		body?: TestWorkflowRun;
		response: WorkflowTestRunResponse;
	};
	"GET /api/v1/workflow/{id}/runs": {
		params: {
			id: string;
		};
		query?: {
			workflowId?: string;
			limit?: number;
			cursor?: string;
			status?: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "PAUSED" | "CANCELED";
		};
		response: WorkflowRunsListResponse;
	};
	"GET /api/v1/workflow/runs/{runId}": {
		params: {
			runId: string;
		};
		response: WorkflowRunDetails;
	};
	"POST /api/v1/workflow/runs/{runId}/cancel": {
		params: {
			runId: string;
		};
		response: WorkflowCancelResponse;
	};
	"GET /api/v1/automations/templates": {
		query?: {
			platforms?: (Array<"TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "TIKTOK" | "REDGIFS" | "YOUTUBE" | "SNAPCHAT" | "BLUESKY" | "THREADS" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "FANVUE" | "HACKERNEWS" | "SUBSTACK"> | string);
			category?: "auto_plug" | "auto_repost" | "comment_to_dm" | "auto_repurpose" | "auto_moderate" | "auto_cleanup";
			triggers?: (Array<"rss" | "post_metrics" | "new_comment" | "new_mention" | "new_dm" | "post_published" | "channel_metrics" | "post_failed" | "onlyfans.subscriptions.new" | "onlyfans.subscriptions.renewed" | "onlyfans.messages.ppv.unlocked"> | string);
		};
		response: {
			success: true;
			data: {
				platforms: Array<"TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "TIKTOK" | "REDGIFS" | "YOUTUBE" | "SNAPCHAT" | "BLUESKY" | "THREADS" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "FANVUE" | "HACKERNEWS" | "SUBSTACK">;
				categories: Array<{
					id: "auto_plug" | "auto_repost" | "comment_to_dm" | "auto_repurpose" | "auto_moderate" | "auto_cleanup";
					label: string;
					description: string;
				}>;
				triggers: Array<{
					id: "rss" | "post_metrics" | "new_comment" | "new_mention" | "new_dm" | "post_published" | "channel_metrics" | "post_failed" | "onlyfans.subscriptions.new" | "onlyfans.subscriptions.renewed" | "onlyfans.messages.ppv.unlocked";
					label: string;
				}>;
				templates: Array<{
					id: string;
					name: string;
					description: string;
					category: "auto_plug" | "auto_repost" | "comment_to_dm" | "auto_repurpose" | "auto_moderate" | "auto_cleanup";
					categoryLabel: string;
					supportedPlatforms: Array<"TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "TIKTOK" | "REDGIFS" | "YOUTUBE" | "SNAPCHAT" | "BLUESKY" | "THREADS" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "FANVUE" | "HACKERNEWS" | "SUBSTACK">;
					recommendedScopes: Array<"GLOBAL" | "CHANNEL" | "POST">;
					overridableFields: Array<"plugText" | "dmText" | "publicReplyText" | "linkUrl">;
					triggerKind: "rss" | "post_metrics" | "new_comment" | "new_mention" | "new_dm" | "post_published" | "channel_metrics" | "post_failed" | "onlyfans.subscriptions.new" | "onlyfans.subscriptions.renewed" | "onlyfans.messages.ppv.unlocked";
					defaultConfig: Record<string, unknown>;
				}>;
			};
		};
	};
	"GET /api/v1/automations": {
		query?: {
			scope?: "GLOBAL" | "CHANNEL" | "POST";
			channelId?: string;
			postId?: string;
			includeCompleted?: "true" | "false";
			onlyReusable?: "true" | "false";
		};
		response: SimpleAutomationListResponse;
	};
	"POST /api/v1/automations": {
		body: {
			name: string;
			description?: string;
			templateId?: string;
			scope?: "GLOBAL" | "CHANNEL" | "POST";
			channelIds?: Array<string>;
			postIds?: Array<string>;
			platforms?: Array<string>;
			config?: Record<string, unknown>;
			isActive?: boolean;
			isOneOff?: boolean;
			postOverrides?: Record<string, {
				plugText?: string;
				dmText?: string;
				publicReplyText?: string;
				linkUrl?: string;
				customNotes?: string;
			}>;
		};
		response: SimpleAutomationDetailsResponse;
	};
	"GET /api/v1/automations/{id}": {
		params: {
			id: string;
		};
		response: SimpleAutomationDetailsResponse;
	};
	"PATCH /api/v1/automations/{id}": {
		params: {
			id: string;
		};
		body?: {
			name?: string;
			description?: string | null;
			config?: Record<string, unknown>;
			isActive?: boolean;
		};
		response: SimpleAutomationDetailsResponse;
	};
	"DELETE /api/v1/automations/{id}": {
		params: {
			id: string;
		};
		response: SimpleAutomationDeleteResponse;
	};
	"POST /api/v1/automations/{id}/active": {
		params: {
			id: string;
		};
		body: {
			isActive: boolean;
		};
		response: SimpleAutomationDetailsResponse;
	};
	"POST /api/v1/automations/{id}/convert-to-dag": {
		params: {
			id: string;
		};
		body?: {
			mode?: "in_place" | "duplicate";
		};
		response: SimpleAutomationConvertResponse;
	};
	"POST /api/v1/automations/{id}/dry-run": {
		params: {
			id: string;
		};
		body?: {
			postId?: string;
			samplePayload?: Record<string, unknown>;
			config?: Record<string, unknown>;
		};
		response: SimpleAutomationDryRunResponse;
	};
	"POST /api/v1/automations/{id}/posts": {
		params: {
			id: string;
		};
		body: {
			postIds: Array<string>;
			muted?: boolean;
			overrideSettings?: {
				plugText?: string;
				dmText?: string;
				publicReplyText?: string;
				linkUrl?: string;
				customNotes?: string;
			} | null;
		};
		response: SimpleAutomationPostsResponse;
	};
	"POST /api/v1/posts": {
		body?: ListPostsQuery;
		response: PostsListResponse;
	};
	"POST /api/v1/posts/create": {
		body: ApiCreatePost;
		response: PostCreateResponse;
	};
	"GET /api/v1/posts/{id}": {
		params: {
			id: string;
		};
		response: PostGetResponse;
	};
	"PATCH /api/v1/posts/{id}": {
		params: {
			id: string;
		};
		body?: ApiUpdatePost;
		response: PostUpdateResponse;
	};
	"DELETE /api/v1/posts/{id}": {
		params: {
			id: string;
			postIds?: Array<string>;
			isMulti?: boolean;
			isScheduled?: boolean;
			clientTxId?: string;
		};
		response: PostDeleteResponse;
	};
	"POST /api/v1/posts/update": {
		body: ApiUpdatePostWithId;
		response: PostUpdateResponse;
	};
	"POST /api/v1/posts/approve": {
		body: ApprovePost;
		response: PostApproveResponse;
	};
	"POST /api/v1/posts/reject": {
		body: RejectPost;
		response: PostRejectResponse;
	};
	"PATCH /api/v1/posts/draft": {
		body: MoveToDraft;
		response: PostMoveToDraftResponse;
	};
	"POST /api/v1/posts/bulk": {
		body: BulkUploadPosts;
		response: PostBulkUploadResponse;
	};
	"GET /api/v1/posts/bulk/status": {
		query: {
			groupId: string;
		};
		response: PostBulkStatusResponse;
	};
	"POST /api/media/upload": {
		body: UploadMedia;
		response: UploadMediaResponse;
	};
	"GET /api/media": {
		query?: {
			search?: string;
			fileType?: "image" | "video" | "audio" | "document" | "archive" | "other";
			folder?: string;
			limit?: number;
			cursor?: string;
		};
		response: MediaLibraryPage;
	};
	"GET /api/media/{id}/status": {
		params: {
			id: string;
		};
		response: MediaStatusResponse;
	};
	"POST /api/v1/media/finalize": {
		body: FinalizeMedia;
		response: MediaFinalizeResponse;
	};
	"POST /api/v1/calendar": {
		body?: GetCalendarSchedule;
		response: CalendarGroupedResponse;
	};
	"GET /api/v1/tags": {
		query?: {
			detailed?: boolean | null;
		};
		response: TagsListResponse;
	};
	"POST /api/v1/tags": {
		body: CreateTag;
		response: TagCreateResponse;
	};
	"PATCH /api/v1/tags/{id}": {
		params: {
			id: string;
		};
		body: UpdateTag;
		response: TagUpdateResponse;
	};
	"DELETE /api/v1/tags/{id}": {
		params: {
			id: string;
		};
		response: TagDeleteResponse;
	};
	"PATCH /api/v1/tags/item": {
		body: UpdateTagOnItem;
		response: TagUpdateItemResponse;
	};
	"POST /api/v1/inbox/search": {
		body: {
			query: string;
			type?: Array<"MESSAGE" | "COMMENT" | "MENTION" | "REVIEW" | "KEYWORD">;
			channelIds?: Array<string>;
			sort?: "asc" | "desc";
			limit?: number;
			offset?: number;
		};
		response: {
			success: true;
			data: {
				items: Array<{
					id: string;
					type: "MESSAGE" | "COMMENT" | "MENTION" | "REVIEW" | "KEYWORD";
					platform: string;
					channelId: string | null;
					conversationId: string | null;
					externalPostId: string | null;
					keywordId: string | null;
					keywordName: string | null;
					withUser: {
						id: string;
						username: string;
						displayName: string;
					};
					lastMessage: string;
					updatedAt: number;
					unread: boolean;
					isPinned: boolean;
					isArchived: boolean;
					priority: "LOW" | "NORMAL" | "MEDIUM" | "HIGH" | "URGENT";
					status: string;
					responseStatus: string;
					sentiment: string | null;
					tags: Array<{
						id: string;
						name: string;
					}>;
					score: number | null;
				}>;
				applied: {
					semanticText?: string;
					phrases?: Array<string>;
					fromHandles?: Array<string>;
					platforms?: Array<"TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "TIKTOK" | "REDGIFS" | "YOUTUBE" | "SNAPCHAT" | "BLUESKY" | "THREADS" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "FANVUE" | "HACKERNEWS" | "SUBSTACK">;
					types?: Array<"MESSAGE" | "COMMENT" | "MENTION" | "REVIEW" | "KEYWORD">;
					priorities?: Array<"LOW" | "NORMAL" | "MEDIUM" | "HIGH" | "URGENT">;
					tags?: Array<string>;
					since: string | null;
					until: string | null;
					isRead?: boolean | null;
					isPinned?: boolean | null;
					isArchived?: boolean | null;
					isAiAssisted?: boolean | null;
					replied?: "replied" | "unreplied" | null;
					statuses?: Array<"OPEN" | "PENDING" | "SNOOZED" | "CLOSED">;
					languages?: Array<string>;
					intents?: Array<string>;
					keywords?: Array<string>;
					sentiments?: Array<string>;
					responseStatus?: "WAITING_FOR_CUSTOMER" | "WAITING_FOR_TEAM" | "NEVER_RESPONDED" | null;
					hasAttachments?: boolean | null;
					assigned?: boolean | null;
					isSpam?: boolean | null;
					warnings?: Array<string>;
				};
				nextOffset: number | null;
			};
		};
	};
	"GET /api/v1/inbox": {
		query?: {
			type?: string;
			conversationCursor?: string;
			commentAndMentionCursor?: string;
			fanslyCursor?: number | null;
			onlyfansCursor?: number | null;
			limit?: number | null;
			offset?: number | null;
			sort?: string;
			isRead?: boolean | null;
			isPinned?: boolean | null;
			isArchived?: boolean | null;
			start?: string;
			end?: string;
		};
		response: InboxListResponse;
	};
	"PATCH /api/v1/inbox/mark-read": {
		body: MarkAsRead;
		response: InboxMarkReadResponse;
	};
	"PATCH /api/v1/inbox/update-pin": {
		body: UpdatePinStatus;
		response: InboxUpdatePinResponse;
	};
	"PATCH /api/v1/inbox/update-priority": {
		body: UpdatePriorityStatus;
		response: InboxUpdatePriorityResponse;
	};
	"PATCH /api/v1/inbox/update-archived": {
		body: UpdateArchivedStatus;
		response: InboxUpdateArchivedResponse;
	};
	"POST /api/v1/inbox/send-comment": {
		body: SendComment;
		response: InboxSendCommentResponse;
	};
	"POST /api/v1/inbox/send-message": {
		body: SendMessage;
		response: InboxSendMessageResponse;
	};
	"POST /api/v1/broadcasts": {
		body: CreateBroadcast;
		response: {
			success: true;
			data: {
				campaignId: string;
				results: Array<({
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: 200;
					jobId: string;
				} | {
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: number;
					error: string;
				})>;
			};
		};
	};
	"GET /api/v1/broadcasts/list": {
		query?: {
			campaignId?: string;
			channelId?: string;
			platform?: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
			status?: "PENDING" | "QUEUED" | "SCHEDULED" | "PROCESSING" | "PAUSED" | "COMPLETED" | "FAILED" | "CANCELLED";
			cursor?: string;
			limit?: number;
		};
		response: {
			success: true;
			data: {
				jobs: Array<{
					jobId: string;
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: "PENDING" | "QUEUED" | "SCHEDULED" | "PROCESSING" | "PAUSED" | "COMPLETED" | "FAILED" | "CANCELLED";
					totalRecipients: number;
					sentCount: number;
					failedCount: number;
					campaignId: string | null;
					createdAt: string;
					scheduledFor: string | null;
				}>;
				nextCursor?: string;
			};
		};
	};
	"GET /api/v1/broadcasts/progress": {
		query: {
			id: string;
			scope: "single" | "campaign";
		};
		response: {
			success: true;
			data: ({
				jobId: string;
				channelId: string;
				platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
				status: "PENDING" | "QUEUED" | "SCHEDULED" | "PROCESSING" | "PAUSED" | "COMPLETED" | "FAILED" | "CANCELLED";
				totalRecipients: number;
				sentCount: number;
				failedCount: number;
				percentComplete: number;
			} | {
				status: "PENDING" | "QUEUED" | "SCHEDULED" | "PROCESSING" | "PAUSED" | "COMPLETED" | "FAILED" | "CANCELLED";
				totalRecipients: number;
				sentCount: number;
				failedCount: number;
				percentComplete: number;
				campaignId: string;
				totalJobs: number;
				jobs: Array<{
					jobId: string;
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: "PENDING" | "QUEUED" | "SCHEDULED" | "PROCESSING" | "PAUSED" | "COMPLETED" | "FAILED" | "CANCELLED";
					totalRecipients: number;
					sentCount: number;
					failedCount: number;
					percentComplete: number;
				}>;
			});
		};
	};
	"POST /api/v1/broadcasts/cancel": {
		body: {
			id: string;
			scope: "single" | "campaign";
		};
		response: {
			success: true;
			data: {
				scope: "single" | "campaign";
				results: Array<{
					jobId: string;
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: number;
					error?: string;
				}>;
			};
		};
	};
	"POST /api/v1/broadcasts/edit": {
		body: {
			id: string;
			scope: "single" | "campaign";
			message?: string;
			scheduledFor?: string;
			media?: Array<{
				item: ({
					id: string;
					source: "POSTTU";
				} | {
					id: string;
					source: "ONLYFANS" | "FANSLY";
					sourceChannelId: string;
				} | {
					id: string;
					source: "FANVUE";
					sourceChannelId: string;
				});
				order?: number;
			}>;
		};
		response: {
			success: true;
			data: {
				scope: "single" | "campaign";
				results: Array<{
					jobId: string;
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: number;
					error?: string;
				}>;
			};
		};
	};
	"POST /api/v1/broadcasts/resume": {
		body: {
			id: string;
			scope: "single" | "campaign";
		};
		response: {
			success: true;
			data: {
				scope: "single" | "campaign";
				results: Array<{
					jobId: string;
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: number;
					error?: string;
				}>;
			};
		};
	};
	"POST /api/v1/broadcasts/retry-failed": {
		body: {
			id: string;
			scope: "single" | "campaign";
		};
		response: {
			success: true;
			data: {
				scope: "single" | "campaign";
				results: Array<{
					jobId: string;
					channelId: string;
					platform: "ONLYFANS" | "FANSLY" | "FANVUE" | "MASTODON" | "BLUESKY" | "TWITTER";
					status: number;
					error?: string;
				}>;
			};
		};
	};
	"POST /api/v1/inbox/message-history": {
		body: GetMessageHistory;
		response: InboxMessageHistoryResponse;
	};
	"POST /api/v1/inbox/delete-item": {
		body: DeleteItem;
		response: InboxDeleteItemResponse;
	};
	"POST /api/v1/inbox/hide-item": {
		body: HideItem;
		response: InboxHideItemResponse;
	};
	"POST /api/v1/inbox/report-item": {
		body: ReportInboxItem;
		response: InboxReportItemResponse;
	};
	"POST /api/v1/inbox/like-item": {
		body?: LikeItem;
		response: InboxLikeItemResponse;
	};
	"POST /api/v1/inbox/unlike-item": {
		body?: UnlikeItem;
		response: InboxUnlikeItemResponse;
	};
	"GET /api/v1/inbox/listening/keywords": {
		response: ListeningKeywordListResponse;
	};
	"POST /api/v1/inbox/listening/keywords": {
		body: CreateKeywordInput;
		response: ListeningKeywordSingleResponse;
	};
	"GET /api/v1/inbox/listening/keywords/{id}": {
		params: {
			id: string;
		};
		response: ListeningKeywordSingleResponse;
	};
	"PATCH /api/v1/inbox/listening/keywords/{id}": {
		params: {
			id: string;
		};
		body?: UpdateKeywordInput;
		response: ListeningKeywordSingleResponse;
	};
	"DELETE /api/v1/inbox/listening/keywords/{id}": {
		params: {
			id: string;
		};
		response: ListeningKeywordDeleteResponse;
	};
	"GET /api/v1/inbox/listening/analytics": {
		query?: {
			days?: number | null;
			keywordId?: string;
			platform?: "TWITTER" | "INSTAGRAM" | "REDDIT" | "ONLYFANS" | "FANSLY" | "FANVUE" | "TIKTOK" | "REDGIFS" | "THREADS" | "SNAPCHAT" | "BLUESKY" | "YOUTUBE" | "LINKEDIN" | "FACEBOOK" | "PINTEREST" | "MESSENGER" | "SLACK" | "TELEGRAM" | "DISCORD" | "GOOGLE_BUSINESS" | "MASTODON" | "HACKERNEWS" | "SUBSTACK";
		};
		response: ListeningAnalyticsResponse;
	};
	"GET /api/v1/scrape/tiktok/profile": {
		query?: {
			handle?: string;
			user_id?: string;
		};
		response: tiktokScrapeProfileResponse;
	};
	"GET /api/v1/scrape/tiktok/profile/region": {
		query: {
			handle: string;
		};
		response: tiktokScrapeProfileRegionResponse;
	};
	"GET /api/v1/scrape/tiktok/user/audience": {
		query: {
			handle: string;
		};
		response: tiktokScrapeUserAudienceResponse;
	};
	"GET /api/v1/scrape/tiktok/profile/videos": {
		query: {
			handle: string;
			user_id?: string;
			sort_by?: string;
			max_cursor?: string;
			region?: string;
			trim?: string;
		};
		response: tiktokScrapeProfileVideosResponse;
	};
	"GET /api/v1/scrape/tiktok/video": {
		query: {
			url: string;
			get_transcript?: string;
			region?: string;
			trim?: string;
			download_media?: string;
		};
		response: tiktokScrapeVideoResponse;
	};
	"GET /api/v1/scrape/tiktok/video/transcript": {
		query: {
			url: string;
			language?: string;
			use_ai_as_fallback?: string;
		};
		response: tiktokScrapeVideoTranscriptResponse;
	};
	"GET /api/v1/scrape/tiktok/user/live": {
		query: {
			handle: string;
		};
		response: tiktokScrapeUserLiveResponse;
	};
	"GET /api/v1/scrape/tiktok/live": {
		query: {
			room_id: string;
			user_id: string;
		};
		response: tiktokScrapeLiveResponse;
	};
	"GET /api/v1/scrape/tiktok/video/comments": {
		query: {
			url: string;
			cursor?: string;
			trim?: string;
		};
		response: tiktokScrapeVideoCommentsResponse;
	};
	"GET /api/v1/scrape/tiktok/video/comment/replies": {
		query: {
			comment_id: string;
			url: string;
			cursor?: string;
		};
		response: tiktokScrapeVideoCommentRepliesResponse;
	};
	"GET /api/v1/scrape/tiktok/user/following": {
		query: {
			handle: string;
			min_time?: string;
			trim?: string;
		};
		response: tiktokScrapeUserFollowingResponse;
	};
	"GET /api/v1/scrape/tiktok/user/followers": {
		query?: {
			handle?: string;
			user_id?: string;
			min_time?: string;
			trim?: string;
		};
		response: tiktokScrapeUserFollowersResponse;
	};
	"GET /api/v1/scrape/tiktok/search/users": {
		query: {
			query: string;
			cursor?: string;
			trim?: string;
		};
		response: tiktokScrapeSearchUsersResponse;
	};
	"GET /api/v1/scrape/tiktok/search/suggestions": {
		query: {
			query: string;
			region?: string;
		};
		response: tiktokScrapeSearchSuggestionsResponse;
	};
	"GET /api/v1/scrape/tiktok/search/hashtag": {
		query: {
			hashtag: string;
			region?: string;
			cursor?: string;
			trim?: string;
		};
		response: tiktokScrapeSearchHashtagResponse;
	};
	"GET /api/v1/scrape/tiktok/search/keyword": {
		query: {
			query: string;
			date_posted?: string;
			sort_by?: string;
			region?: string;
			cursor?: string;
			trim?: string;
		};
		response: tiktokScrapeSearchKeywordResponse;
	};
	"GET /api/v1/scrape/tiktok/search/top": {
		query: {
			query: string;
			publish_time?: string;
			sort_by?: string;
			region?: string;
			cursor?: string;
		};
		response: tiktokScrapeSearchTopResponse;
	};
	"GET /api/v1/scrape/tiktok/creators/popular": {
		query?: {
			page?: string;
			sortBy?: string;
			followerCount?: string;
			creatorCountry?: string;
			audienceCountry?: string;
		};
		response: tiktokScrapeCreatorsPopularResponse;
	};
	"GET /api/v1/scrape/tiktok/song": {
		query: {
			clipId: string;
		};
		response: tiktokScrapeSongResponse;
	};
	"GET /api/v1/scrape/tiktok/song/videos": {
		query?: {
			clipId?: string;
			cursor?: string;
		};
		response: tiktokScrapeSongVideosResponse;
	};
	"GET /api/v1/scrape/tiktok/get-trending-feed": {
		query: {
			region: string;
			trim?: string;
		};
		response: tiktokScrapeGetTrendingFeedResponse;
	};
	"GET /api/v1/scrape/tiktok/shop/search": {
		query: {
			query: string;
			page?: string;
			region?: string;
		};
		response: tiktokShopScrapeSearchResponse;
	};
	"GET /api/v1/scrape/tiktok/shop/products": {
		query: {
			url: string;
			cursor?: string;
			sort_by?: string;
			region?: string;
		};
		response: tiktokShopScrapeProductsResponse;
	};
	"GET /api/v1/scrape/tiktok/product": {
		query: {
			url: string;
			region?: string;
		};
		response: tiktokShopScrapeTiktokProductResponse;
	};
	"GET /api/v1/scrape/tiktok/shop/product/reviews": {
		query?: {
			url?: string;
			product_id?: string;
			region?: string;
			page?: string;
		};
		response: tiktokShopScrapeProductReviewsResponse;
	};
	"GET /api/v1/scrape/tiktok/user/showcase": {
		query: {
			handle: string;
			region?: string;
			cursor?: string;
		};
		response: tiktokShopScrapeTiktokUserShowcaseResponse;
	};
	"GET /api/v1/scrape/instagram/profile": {
		query: {
			handle: string;
			trim?: string;
		};
		response: instagramScrapeProfileResponse;
	};
	"GET /api/v1/scrape/instagram/basic-profile": {
		query?: {
			userId?: string;
		};
		response: instagramScrapeBasicProfileResponse;
	};
	"GET /api/v1/scrape/instagram/user/posts": {
		query: {
			handle: string;
			next_max_id?: string;
			trim?: string;
		};
		response: instagramScrapeUserPostsResponse;
	};
	"GET /api/v1/scrape/instagram/user/reels": {
		query?: {
			user_id?: string;
			handle?: string;
			max_id?: string;
			trim?: string;
		};
		response: instagramScrapeUserReelsResponse;
	};
	"GET /api/v1/scrape/instagram/post": {
		query: {
			url: string;
			region?: string;
			trim?: string;
			download_media?: string;
		};
		response: instagramScrapePostResponse;
	};
	"GET /api/v1/scrape/instagram/media/transcript": {
		query: {
			url: string;
		};
		response: instagramScrapeMediaTranscriptResponse;
	};
	"GET /api/v1/scrape/instagram/search/hashtag": {
		query: {
			hashtag: string;
			date_posted?: string;
			media_type?: string;
			cursor?: string;
		};
		response: instagramScrapeSearchHashtagResponse;
	};
	"GET /api/v1/scrape/instagram/search/profiles": {
		query: {
			query: string;
			cursor?: string;
		};
		response: instagramScrapeSearchProfilesResponse;
	};
	"GET /api/v1/scrape/instagram/reels/search": {
		query: {
			query: string;
			date_posted?: string;
			page?: string;
		};
		response: instagramScrapeReelsSearchResponse;
	};
	"GET /api/v1/scrape/instagram/audio/reels": {
		query: {
			audio_id: string;
			cursor?: string;
		};
		response: instagramScrapeAudioReelsResponse;
	};
	"GET /api/v1/scrape/instagram/reels/trending": {
		response: instagramScrapeReelsTrendingResponse;
	};
	"GET /api/v1/scrape/instagram/post/comments": {
		query: {
			url: string;
			cursor?: string;
		};
		response: instagramScrapePostCommentsResponse;
	};
	"GET /api/v1/scrape/instagram/user/highlights": {
		query?: {
			user_id?: string;
			handle?: string;
		};
		response: instagramScrapeUserHighlightsResponse;
	};
	"GET /api/v1/scrape/instagram/user/highlight/detail": {
		query?: {
			id?: string;
		};
		response: instagramScrapeUserHighlightDetailResponse;
	};
	"GET /api/v1/scrape/instagram/user/embed": {
		query: {
			handle: string;
		};
		response: instagramScrapeUserEmbedResponse;
	};
	"GET /api/v1/scrape/youtube/channel": {
		query?: {
			channelId?: string;
			handle?: string;
			url?: string;
		};
		response: youtubeScrapeChannelResponse;
	};
	"GET /api/v1/scrape/youtube/channel-videos": {
		query?: {
			channelId?: string;
			handle?: string;
			sort?: string;
			continuationToken?: string;
			is_paid_promotions?: string;
			includeExtras?: string;
		};
		response: youtubeScrapeChannelVideosResponse;
	};
	"GET /api/v1/scrape/youtube/channel/playlists": {
		query?: {
			channelId?: string;
			handle?: string;
			continuationToken?: string;
		};
		response: youtubeScrapeChannelPlaylistsResponse;
	};
	"GET /api/v1/scrape/youtube/channel/lives": {
		query?: {
			channelId?: string;
			handle?: string;
			continuationToken?: string;
		};
		response: youtubeScrapeChannelLivesResponse;
	};
	"GET /api/v1/scrape/youtube/channel/community-posts": {
		query?: {
			channelId?: string;
			handle?: string;
			continuationToken?: string;
		};
		response: youtubeScrapeChannelCommunityPostsResponse;
	};
	"GET /api/v1/scrape/youtube/channel/shorts": {
		query?: {
			handle?: string;
			channelId?: string;
			sort?: string;
			continuationToken?: string;
		};
		response: youtubeScrapeChannelShortsResponse;
	};
	"GET /api/v1/scrape/youtube/video": {
		query: {
			url: string;
			language?: string;
		};
		response: youtubeScrapeVideoResponse;
	};
	"GET /api/v1/scrape/youtube/video/transcript": {
		query: {
			url: string;
			language?: string;
		};
		response: youtubeScrapeVideoTranscriptResponse;
	};
	"GET /api/v1/scrape/youtube/video/sponsors": {
		query: {
			url: string;
			language?: string;
		};
		response: youtubeScrapeVideoSponsorsResponse;
	};
	"GET /api/v1/scrape/youtube/search": {
		query: {
			query: string;
			uploadDate?: string;
			sortBy?: string;
			type?: string;
			duration?: string;
			region?: string;
			continuationToken?: string;
			includeExtras?: string;
		};
		response: youtubeScrapeSearchResponse;
	};
	"GET /api/v1/scrape/youtube/search/hashtag": {
		query: {
			hashtag: string;
			continuationToken?: string;
			type?: string;
		};
		response: youtubeScrapeSearchHashtagResponse;
	};
	"GET /api/v1/scrape/youtube/video/comments": {
		query: {
			url: string;
			continuationToken?: string;
			order?: string;
		};
		response: youtubeScrapeVideoCommentsResponse;
	};
	"GET /api/v1/scrape/youtube/video/comment/replies": {
		query: {
			continuationToken: string;
		};
		response: youtubeScrapeVideoCommentRepliesResponse;
	};
	"GET /api/v1/scrape/youtube/shorts/trending": {
		response: youtubeScrapeShortsTrendingResponse;
	};
	"GET /api/v1/scrape/youtube/playlist": {
		query: {
			playlist_id: string;
		};
		response: youtubeScrapePlaylistResponse;
	};
	"GET /api/v1/scrape/youtube/community-post": {
		query: {
			url: string;
		};
		response: youtubeScrapeCommunityPostResponse;
	};
	"GET /api/v1/scrape/rumble/search": {
		query: {
			query: string;
			cursor?: string;
		};
		response: rumbleScrapeSearchResponse;
	};
	"GET /api/v1/scrape/rumble/channel/videos": {
		query?: {
			handle?: string;
			url?: string;
			cursor?: string;
		};
		response: rumbleScrapeChannelVideosResponse;
	};
	"GET /api/v1/scrape/rumble/video": {
		query: {
			url: string;
		};
		response: rumbleScrapeVideoResponse;
	};
	"GET /api/v1/scrape/rumble/video/transcript": {
		query: {
			url: string;
		};
		response: rumbleScrapeVideoTranscriptResponse;
	};
	"GET /api/v1/scrape/rumble/video/comments": {
		query: {
			url: string;
		};
		response: rumbleScrapeVideoCommentsResponse;
	};
	"GET /api/v1/scrape/linkedin/profile": {
		query: {
			url: string;
		};
		response: linkedinScrapeProfileResponse;
	};
	"GET /api/v1/scrape/linkedin/company": {
		query: {
			url: string;
		};
		response: linkedinScrapeCompanyResponse;
	};
	"GET /api/v1/scrape/linkedin/company/posts": {
		query: {
			url: string;
			page?: string;
		};
		response: linkedinScrapeCompanyPostsResponse;
	};
	"GET /api/v1/scrape/linkedin/search/posts": {
		query: {
			query: string;
			date_posted?: string;
			cursor?: string;
		};
		response: linkedinScrapeSearchPostsResponse;
	};
	"GET /api/v1/scrape/linkedin/post": {
		query: {
			url: string;
		};
		response: linkedinScrapePostResponse;
	};
	"GET /api/v1/scrape/linkedin/post/transcript": {
		query: {
			url: string;
		};
		response: linkedinScrapePostTranscriptResponse;
	};
	"GET /api/v1/scrape/facebook/profile": {
		query: {
			url: string;
			get_business_hours?: string;
		};
		response: facebookScrapeProfileResponse;
	};
	"GET /api/v1/scrape/facebook/profile/reels": {
		query: {
			url: string;
			next_page_id?: string;
			cursor?: string;
		};
		response: facebookScrapeProfileReelsResponse;
	};
	"GET /api/v1/scrape/facebook/profile/photos": {
		query: {
			url: string;
			next_page_id?: string;
			cursor?: string;
		};
		response: facebookScrapeProfilePhotosResponse;
	};
	"GET /api/v1/scrape/facebook/profile/posts": {
		query?: {
			url?: string;
			pageId?: string;
			cursor?: string;
		};
		response: facebookScrapeProfilePostsResponse;
	};
	"GET /api/v1/scrape/facebook/profile/events": {
		query: {
			url: string;
			cursor?: string;
		};
		response: facebookScrapeProfileEventsResponse;
	};
	"GET /api/v1/scrape/facebook/post": {
		query: {
			url: string;
		};
		response: facebookScrapePostResponse;
	};
	"GET /api/v1/scrape/facebook/post/transcript": {
		query: {
			url: string;
		};
		response: facebookScrapePostTranscriptResponse;
	};
	"GET /api/v1/scrape/facebook/post/comments": {
		query?: {
			url?: string;
			feedback_id?: string;
			cursor?: string;
		};
		response: facebookScrapePostCommentsResponse;
	};
	"GET /api/v1/scrape/facebook/post/comment/replies": {
		query: {
			feedback_id: string;
			expansion_token: string;
			cursor?: string;
		};
		response: facebookScrapePostCommentRepliesResponse;
	};
	"GET /api/v1/scrape/facebook/group/posts": {
		query?: {
			url?: string;
			group_id?: string;
			sort_by?: string;
			cursor?: string;
		};
		response: facebookScrapeGroupPostsResponse;
	};
	"GET /api/v1/scrape/github/user": {
		query?: {
			handle?: string;
			url?: string;
		};
		response: githubScrapeUserResponse;
	};
	"GET /api/v1/scrape/github/user/repositories": {
		query?: {
			handle?: string;
			url?: string;
			type?: string;
			sort?: string;
			direction?: string;
			cursor?: string;
		};
		response: githubScrapeUserRepositoriesResponse;
	};
	"GET /api/v1/scrape/github/user/pull-requests": {
		query: {
			handle: string;
			since?: string;
			until?: string;
			cursor?: string;
		};
		response: githubScrapeUserPullRequestsResponse;
	};
	"GET /api/v1/scrape/github/user/activity": {
		query?: {
			handle?: string;
			url?: string;
			year?: string;
			cursor?: string;
		};
		response: githubScrapeUserActivityResponse;
	};
	"GET /api/v1/scrape/github/user/followers": {
		query?: {
			handle?: string;
			url?: string;
			cursor?: string;
		};
		response: githubScrapeUserFollowersResponse;
	};
	"GET /api/v1/scrape/github/user/following": {
		query?: {
			handle?: string;
			url?: string;
			cursor?: string;
		};
		response: githubScrapeUserFollowingResponse;
	};
	"GET /api/v1/scrape/github/user/contributions": {
		query?: {
			handle?: string;
			url?: string;
			year?: string;
		};
		response: githubScrapeUserContributionsResponse;
	};
	"GET /api/v1/scrape/github/repository": {
		query: {
			url: string;
		};
		response: githubScrapeRepositoryResponse;
	};
	"GET /api/v1/scrape/github/trending/repositories": {
		query?: {
			language?: string;
			since?: string;
			spoken_language_code?: string;
		};
		response: githubScrapeTrendingRepositoriesResponse;
	};
	"GET /api/v1/scrape/github/trending/developers": {
		query?: {
			language?: string;
			since?: string;
		};
		response: githubScrapeTrendingDevelopersResponse;
	};
	"GET /api/v1/scrape/facebook/marketplace/location/search": {
		query: {
			query: string;
		};
		response: facebookMarketplaceScrapeLocationSearchResponse;
	};
	"GET /api/v1/scrape/facebook/marketplace/search": {
		query: {
			query: string;
			lat: string;
			lng: string;
			radius_km?: string;
			min_price?: string;
			max_price?: string;
			count?: string;
			sort_by?: string;
			delivery_method?: string;
			condition?: string;
			date_listed?: string;
			availability?: string;
			cursor?: string;
		};
		response: facebookMarketplaceScrapeSearchResponse;
	};
	"GET /api/v1/scrape/facebook/marketplace/item": {
		query?: {
			id?: string;
			url?: string;
		};
		response: facebookMarketplaceScrapeItemResponse;
	};
	"GET /api/v1/scrape/facebook/events/search": {
		query: {
			query: string;
			cursor?: string;
		};
		response: facebookEventsScrapeSearchResponse;
	};
	"GET /api/v1/scrape/facebook/events": {
		query: {
			url: string;
			time?: string;
			cursor?: string;
		};
		response: facebookEventsScrapeResponse;
	};
	"GET /api/v1/scrape/facebook/event/details": {
		query?: {
			id?: string;
			url?: string;
		};
		response: facebookEventsScrapeFacebookEventDetailsResponse;
	};
	"GET /api/v1/scrape/facebook/adLibrary/ad": {
		query?: {
			id?: string;
			url?: string;
			trim?: string;
		};
		response: facebookAdLibraryScrapeFacebookAdLibraryAdResponse;
	};
	"GET /api/v1/scrape/facebook/adLibrary/ad/transcript": {
		query?: {
			id?: string;
			url?: string;
		};
		response: facebookAdLibraryScrapeFacebookAdLibraryAdTranscriptResponse;
	};
	"GET /api/v1/scrape/facebook/adLibrary/search/ads": {
		query: {
			query: string;
			sort_by?: string;
			search_type?: string;
			ad_type?: string;
			country?: string;
			status?: string;
			media_type?: string;
			start_date?: string;
			end_date?: string;
			cursor?: string;
			trim?: string;
		};
		response: facebookAdLibraryScrapeFacebookAdLibrarySearchAdsResponse;
	};
	"GET /api/v1/scrape/facebook/adLibrary/company/ads": {
		query?: {
			pageId?: string;
			companyName?: string;
			country?: string;
			status?: string;
			media_type?: string;
			language?: string;
			sort_by?: string;
			start_date?: string;
			end_date?: string;
			cursor?: string;
			trim?: string;
		};
		response: facebookAdLibraryScrapeFacebookAdLibraryCompanyAdsResponse;
	};
	"GET /api/v1/scrape/facebook/adLibrary/search/companies": {
		query: {
			query: string;
		};
		response: facebookAdLibraryScrapeFacebookAdLibrarySearchCompaniesResponse;
	};
	"GET /api/v1/scrape/tiktok/ad-library/search": {
		query?: {
			region?: string;
			period?: string;
			query?: string;
			advertiser_name?: string;
			order_by?: string;
			industry?: string;
			objective?: string;
			duration?: string;
			likes?: string;
			ad_format?: string;
			ad_language?: string;
			cursor?: string;
		};
		response: tiktokAdLibraryScrapeSearchResponse;
	};
	"GET /api/v1/scrape/tiktok/ad-library/ad": {
		query: {
			ad_id: string;
		};
		response: tiktokAdLibraryScrapeAdResponse;
	};
	"GET /api/v1/scrape/google/company/ads": {
		query?: {
			domain?: string;
			advertiser_id?: string;
			topic?: string;
			region?: string;
			start_date?: string;
			end_date?: string;
			platform?: string;
			format?: string;
			get_ad_details?: string;
			cursor?: string;
		};
		response: googleAdLibraryScrapeGoogleCompanyAdsResponse;
	};
	"GET /api/v1/scrape/google/ad": {
		query: {
			url: string;
		};
		response: googleAdLibraryScrapeGoogleAdResponse;
	};
	"GET /api/v1/scrape/google/adLibrary/advertisers/search": {
		query: {
			query: string;
			region?: string;
		};
		response: googleAdLibraryScrapeGoogleAdLibraryAdvertisersSearchResponse;
	};
	"GET /api/v1/scrape/linkedin/ads/search": {
		query?: {
			company?: string;
			keyword?: string;
			companyId?: string;
			countries?: string;
			startDate?: string;
			endDate?: string;
			paginationToken?: string;
		};
		response: linkedinAdLibraryScrapeLinkedinAdsSearchResponse;
	};
	"GET /api/v1/scrape/linkedin/ad": {
		query: {
			url: string;
		};
		response: linkedinAdLibraryScrapeLinkedinAdResponse;
	};
	"GET /api/v1/scrape/twitter/profile": {
		query: {
			handle: string;
		};
		response: twitterScrapeProfileResponse;
	};
	"GET /api/v1/scrape/twitter/user-tweets": {
		query: {
			handle: string;
			trim?: string;
		};
		response: twitterScrapeUserTweetsResponse;
	};
	"GET /api/v1/scrape/twitter/tweet": {
		query: {
			url: string;
			trim?: string;
		};
		response: twitterScrapeTweetResponse;
	};
	"GET /api/v1/scrape/twitter/tweet/transcript": {
		query: {
			url: string;
		};
		response: twitterScrapeTweetTranscriptResponse;
	};
	"GET /api/v1/scrape/twitter/community": {
		query: {
			url: string;
		};
		response: twitterScrapeCommunityResponse;
	};
	"GET /api/v1/scrape/twitter/community/tweets": {
		query: {
			url: string;
		};
		response: twitterScrapeCommunityTweetsResponse;
	};
	"GET /api/v1/scrape/reddit/subreddit/details": {
		query?: {
			subreddit?: string;
			url?: string;
		};
		response: redditScrapeSubredditDetailsResponse;
	};
	"GET /api/v1/scrape/reddit/subreddit": {
		query: {
			subreddit: string;
			timeframe?: string;
			sort?: string;
			after?: string;
			trim?: string;
		};
		response: redditScrapeSubredditResponse;
	};
	"GET /api/v1/scrape/reddit/subreddit/search": {
		query: {
			subreddit: string;
			query?: string;
			sort?: string;
			timeframe?: string;
			cursor?: string;
		};
		response: redditScrapeSubredditSearchResponse;
	};
	"GET /api/v1/scrape/reddit/post/comments": {
		query: {
			url: string;
			cursor?: string;
			trim?: string;
		};
		response: redditScrapePostCommentsResponse;
	};
	"GET /api/v1/scrape/reddit/post/transcript": {
		query: {
			url: string;
			language?: string;
		};
		response: redditScrapePostTranscriptResponse;
	};
	"GET /api/v1/scrape/reddit/search": {
		query: {
			query: string;
			sort?: string;
			timeframe?: string;
			after?: string;
			trim?: string;
		};
		response: redditScrapeSearchResponse;
	};
	"GET /api/v1/scrape/truthsocial/profile": {
		query: {
			handle: string;
		};
		response: truthSocialScrapeTruthsocialProfileResponse;
	};
	"GET /api/v1/scrape/truthsocial/user/posts": {
		query?: {
			handle?: string;
			user_id?: string;
			next_max_id?: string;
			trim?: string;
		};
		response: truthSocialScrapeTruthsocialUserPostsResponse;
	};
	"GET /api/v1/scrape/truthsocial/post": {
		query: {
			url: string;
		};
		response: truthSocialScrapeTruthsocialPostResponse;
	};
	"GET /api/v1/scrape/threads/profile": {
		query: {
			handle: string;
		};
		response: threadsScrapeProfileResponse;
	};
	"GET /api/v1/scrape/threads/user/posts": {
		query: {
			handle: string;
			trim?: string;
		};
		response: threadsScrapeUserPostsResponse;
	};
	"GET /api/v1/scrape/threads/post": {
		query: {
			url: string;
			trim?: string;
		};
		response: threadsScrapePostResponse;
	};
	"GET /api/v1/scrape/threads/search": {
		query: {
			query: string;
			start_date?: string;
			end_date?: string;
			trim?: string;
		};
		response: threadsScrapeSearchResponse;
	};
	"GET /api/v1/scrape/threads/search/users": {
		query: {
			query: string;
		};
		response: threadsScrapeSearchUsersResponse;
	};
	"GET /api/v1/scrape/bluesky/profile": {
		query: {
			handle: string;
		};
		response: blueskyScrapeProfileResponse;
	};
	"GET /api/v1/scrape/bluesky/user/posts": {
		query?: {
			handle?: string;
			user_id?: string;
		};
		response: blueskyScrapeUserPostsResponse;
	};
	"GET /api/v1/scrape/bluesky/post": {
		query: {
			url: string;
		};
		response: blueskyScrapePostResponse;
	};
	"GET /api/v1/scrape/pinterest/search": {
		query: {
			query: string;
			cursor?: string;
			trim?: string;
		};
		response: pinterestScrapeSearchResponse;
	};
	"GET /api/v1/scrape/pinterest/pin": {
		query: {
			url: string;
			trim?: string;
		};
		response: pinterestScrapePinResponse;
	};
	"GET /api/v1/scrape/pinterest/user/boards": {
		query: {
			handle: string;
			trim?: string;
		};
		response: pinterestScrapeUserBoardsResponse;
	};
	"GET /api/v1/scrape/pinterest/board": {
		query: {
			url: string;
			cursor?: string;
			trim?: string;
		};
		response: pinterestScrapeBoardResponse;
	};
	"GET /api/v1/scrape/google/search": {
		query: {
			query: string;
			region?: string;
			date_posted?: string;
			page?: string;
		};
		response: googleScrapeSearchResponse;
	};
	"GET /api/v1/scrape/twitch/profile": {
		query: {
			handle: string;
		};
		response: twitchScrapeProfileResponse;
	};
	"GET /api/v1/scrape/twitch/user/videos": {
		query: {
			handle: string;
			filter_by?: string;
			sort_by?: string;
		};
		response: twitchScrapeUserVideosResponse;
	};
	"GET /api/v1/scrape/twitch/user/schedule": {
		query: {
			handle: string;
		};
		response: twitchScrapeUserScheduleResponse;
	};
	"GET /api/v1/scrape/twitch/clip": {
		query: {
			url: string;
		};
		response: twitchScrapeClipResponse;
	};
	"GET /api/v1/scrape/apple-music/artist": {
		query?: {
			id?: string;
			url?: string;
		};
		response: appleMusicScrapeArtistResponse;
	};
	"GET /api/v1/scrape/apple-music/album": {
		query?: {
			id?: string;
			url?: string;
		};
		response: appleMusicScrapeAlbumResponse;
	};
	"GET /api/v1/scrape/apple-music/track": {
		query?: {
			id?: string;
			url?: string;
		};
		response: appleMusicScrapeTrackResponse;
	};
	"GET /api/v1/scrape/apple-music/search": {
		query: {
			query: string;
			type?: string;
		};
		response: appleMusicScrapeSearchResponse;
	};
	"GET /api/v1/scrape/spotify/artist": {
		query?: {
			id?: string;
			url?: string;
		};
		response: spotifyScrapeArtistResponse;
	};
	"GET /api/v1/scrape/spotify/track": {
		query?: {
			id?: string;
			url?: string;
		};
		response: spotifyScrapeTrackResponse;
	};
	"GET /api/v1/scrape/spotify/album": {
		query?: {
			id?: string;
			url?: string;
		};
		response: spotifyScrapeAlbumResponse;
	};
	"GET /api/v1/scrape/spotify/search": {
		query: {
			query: string;
		};
		response: spotifyScrapeSearchResponse;
	};
	"GET /api/v1/scrape/spotify/podcast": {
		query?: {
			id?: string;
			url?: string;
		};
		response: spotifyScrapePodcastResponse;
	};
	"GET /api/v1/scrape/spotify/podcast/episodes": {
		query?: {
			id?: string;
			url?: string;
			cursor?: string;
		};
		response: spotifyScrapePodcastEpisodesResponse;
	};
	"GET /api/v1/scrape/soundcloud/artist": {
		query?: {
			handle?: string;
			url?: string;
		};
		response: soundcloudScrapeArtistResponse;
	};
	"GET /api/v1/scrape/soundcloud/artist/tracks": {
		query?: {
			handle?: string;
			url?: string;
			cursor?: string;
		};
		response: soundcloudScrapeArtistTracksResponse;
	};
	"GET /api/v1/scrape/soundcloud/track": {
		query: {
			url: string;
		};
		response: soundcloudScrapeTrackResponse;
	};
	"GET /api/v1/scrape/kwai/profile": {
		query?: {
			handle?: string;
			url?: string;
		};
		response: kwaiScrapeProfileResponse;
	};
	"GET /api/v1/scrape/kwai/user/posts": {
		query?: {
			handle?: string;
			url?: string;
			cursor?: string;
			count?: string;
		};
		response: kwaiScrapeUserPostsResponse;
	};
	"GET /api/v1/scrape/kwai/post": {
		query?: {
			url?: string;
		};
		response: kwaiScrapePostResponse;
	};
	"GET /api/v1/scrape/kick/clip": {
		query: {
			url: string;
		};
		response: kickScrapeClipResponse;
	};
	"GET /api/v1/scrape/snapchat/profile": {
		query: {
			handle: string;
		};
		response: snapchatScrapeProfileResponse;
	};
	"GET /api/v1/scrape/snapchat/spotlight": {
		query: {
			url: string;
		};
		response: snapchatScrapeSpotlightResponse;
	};
	"GET /api/v1/scrape/snapchat/spotlight/comments": {
		query: {
			url: string;
			cursor?: string;
		};
		response: snapchatScrapeSpotlightCommentsResponse;
	};
	"GET /api/v1/scrape/linktree": {
		query: {
			url: string;
		};
		response: linktreeScrapeResponse;
	};
	"GET /api/v1/scrape/komi": {
		query: {
			url: string;
		};
		response: komiScrapeResponse;
	};
	"GET /api/v1/scrape/pillar": {
		query: {
			url: string;
		};
		response: pillarScrapeResponse;
	};
	"GET /api/v1/scrape/linkbio": {
		query: {
			url: string;
		};
		response: linkbioScrapeResponse;
	};
	"GET /api/v1/scrape/amazon/shop": {
		query: {
			url: string;
		};
		response: amazonShopScrapeResponse;
	};
	"GET /api/v1/scrape/linkme": {
		query: {
			url: string;
		};
		response: linkmeScrapeResponse;
	};
	"GET /api/v1/mastodon/account/me": {
		query: {
			channelId: string;
		};
		response: MastodonUserGetMeResponse;
	};
	"POST /api/v1/mastodon/account/me": {
		body: {
			channelId: string;
		};
		response: MastodonUserGetMeResponse;
	};
	"GET /api/v1/mastodon/users/item": {
		query: {
			channelId: string;
			userId: string;
		};
		response: MastodonUserGetResponse;
	};
	"POST /api/v1/mastodon/users/get": {
		body: {
			channelId: string;
			userId: string;
		};
		response: MastodonUserGetResponse;
	};
	"GET /api/v1/mastodon/users/statuses": {
		query: {
			channelId: string;
			accountId: string;
			limit?: number;
			max_id?: string;
			since_id?: string;
			min_id?: string;
			only_media?: boolean;
			exclude_replies?: boolean;
			exclude_reblogs?: boolean;
			pinned?: boolean;
			tagged?: string;
		};
		response: MastodonUserStatusesResponse;
	};
	"POST /api/v1/mastodon/users/statuses": {
		body: {
			channelId: string;
			accountId: string;
			limit?: number;
			max_id?: string;
			since_id?: string;
			min_id?: string;
			only_media?: boolean;
			exclude_replies?: boolean;
			exclude_reblogs?: boolean;
			pinned?: boolean;
			tagged?: string;
		};
		response: MastodonUserStatusesResponse;
	};
	"POST /api/v1/mastodon/account/update": {
		body: MastodonUpdateProfileInput;
		response: MastodonUserUpdateResponse;
	};
	"POST /api/v1/mastodon/users/relationships": {
		body: {
			channelId: string;
			accountIds: Array<string>;
		};
		response: MastodonUserRelationshipsResponse;
	};
	"POST /api/v1/mastodon/users/follow": {
		body: {
			channelId: string;
			targetAccountId: string;
		};
		response: MastodonUserFollowResponse;
	};
	"POST /api/v1/mastodon/users/unfollow": {
		body: {
			channelId: string;
			userId: string;
		};
		response: MastodonUserUnfollowResponse;
	};
	"POST /api/v1/mastodon/users/block": {
		body: {
			channelId: string;
			userId: string;
		};
		response: MastodonUserBlockResponse;
	};
	"POST /api/v1/mastodon/users/unblock": {
		body: {
			channelId: string;
			userId: string;
		};
		response: MastodonUserUnblockResponse;
	};
	"POST /api/v1/mastodon/users/mute": {
		body: {
			channelId: string;
			userId: string;
		};
		response: MastodonUserMuteResponse;
	};
	"POST /api/v1/mastodon/users/unmute": {
		body: {
			channelId: string;
			userId: string;
		};
		response: MastodonUserUnmuteResponse;
	};
	"POST /api/v1/mastodon/search": {
		body: {
			channelId: string;
			q: string;
			type?: "accounts" | "statuses" | "hashtags";
			resolve?: boolean;
			limit?: number;
			max_id?: string;
			min_id?: string;
		};
		response: MastodonSearchResponse;
	};
	"GET /api/v1/mastodon/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: MastodonPostGetResponse;
	};
	"POST /api/v1/mastodon/posts/get": {
		body: {
			channelId: string;
			postIds: Array<string>;
		};
		response: MastodonPostGetResponse;
	};
	"GET /api/v1/mastodon/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: MastodonPostListResponse;
	};
	"POST /api/v1/mastodon/posts/list": {
		body: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: MastodonPostListResponse;
	};
	"POST /api/v1/mastodon/posts/delete": {
		body: {
			channelId: string;
			postIds: Array<string>;
		};
		response: MastodonPostDeleteResponse;
	};
	"POST /api/v1/mastodon/posts/update": {
		body: {
			channelId: string;
			externalPostId: string;
			status?: string;
			media_ids?: Array<string>;
			sensitive?: boolean;
			spoiler_text?: string;
			language?: string;
			poll?: {
				options: Array<string>;
				expires_in: number;
				multiple?: boolean;
				hide_totals?: boolean;
			};
		};
		response: MastodonPostUpdateResponse;
	};
	"POST /api/v1/mastodon/posts/like": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostLikeResponse;
	};
	"POST /api/v1/mastodon/posts/unlike": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostUnlikeResponse;
	};
	"POST /api/v1/mastodon/posts/reblog": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostReblogResponse;
	};
	"POST /api/v1/mastodon/posts/unreblog": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostUnreblogResponse;
	};
	"POST /api/v1/mastodon/posts/pin": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostPinResponse;
	};
	"POST /api/v1/mastodon/posts/unpin": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostUnpinResponse;
	};
	"POST /api/v1/mastodon/posts/bookmark": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostBookmarkResponse;
	};
	"POST /api/v1/mastodon/posts/unbookmark": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostUnbookmarkResponse;
	};
	"POST /api/v1/mastodon/posts/mute": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostMuteResponse;
	};
	"POST /api/v1/mastodon/posts/unmute": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostUnmuteResponse;
	};
	"GET /api/v1/mastodon/polls/item": {
		query: {
			channelId: string;
			pollId: string;
		};
		response: MastodonPollGetResponse;
	};
	"POST /api/v1/mastodon/polls/get": {
		body: {
			channelId: string;
			pollId: string;
		};
		response: MastodonPollGetResponse;
	};
	"POST /api/v1/mastodon/polls/vote": {
		body: {
			channelId: string;
			pollId: string;
			choices: Array<number>;
		};
		response: MastodonPollVoteResponse;
	};
	"GET /api/v1/mastodon/posts/comments/item": {
		query: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostCommentGetResponse;
	};
	"POST /api/v1/mastodon/posts/comments/get": {
		body: {
			channelId: string;
			externalPostId: string;
		};
		response: MastodonPostCommentGetResponse;
	};
	"POST /api/v1/mastodon/posts/comments/create": {
		body: MastodonCreateCommentInput;
		response: MastodonPostCommentCreateResponse;
	};
	"POST /api/v1/mastodon/posts/comments/delete": {
		body: {
			channelId: string;
			externalCommentId: string;
		};
		response: MastodonPostCommentDeleteResponse;
	};
	"GET /api/v1/mastodon/conversations": {
		query: {
			channelId: string;
			limit?: number;
			max_id?: string;
			since_id?: string;
			min_id?: string;
		};
		response: MastodonConversationListResponse;
	};
	"POST /api/v1/mastodon/conversations": {
		body: {
			channelId: string;
			limit?: number;
			max_id?: string;
			since_id?: string;
			min_id?: string;
		};
		response: MastodonConversationListResponse;
	};
	"POST /api/v1/mastodon/conversations/read": {
		body: {
			channelId: string;
			conversationId: string;
		};
		response: MastodonConversationReadResponse;
	};
	"POST /api/v1/mastodon/conversations/delete": {
		body: {
			channelId: string;
			conversationId: string;
		};
		response: MastodonConversationDeleteResponse;
	};
	"GET /api/v1/mastodon/conversations/find-by-status": {
		query: {
			channelId: string;
			statusId: string;
			senderAccountId: string;
			inReplyToId?: string;
		};
		response: MastodonConversationFindByStatusResponse;
	};
	"POST /api/v1/mastodon/conversations/find-by-status": {
		body: {
			channelId: string;
			statusId: string;
			senderAccountId: string;
			inReplyToId?: string;
		};
		response: MastodonConversationFindByStatusResponse;
	};
	"POST /api/v1/mastodon/conversations/message/send": {
		body: {
			channelId: string;
			chatId: string;
			messageData: (CreateMessage & unknown);
			idempotencyKey?: string;
		};
		response: MastodonUserMessageSendResponse;
	};
	"GET /api/v1/mastodon/media/item": {
		query: {
			channelId: string;
			mediaId: string;
		};
		response: MastodonMediaGetResponse;
	};
	"POST /api/v1/mastodon/media/get": {
		body: {
			channelId: string;
			mediaId: string;
		};
		response: MastodonMediaGetResponse;
	};
	"POST /api/v1/mastodon/media/update": {
		body: {
			channelId: string;
			mediaId: string;
			description?: string;
			focus?: (string | {
				x?: number;
				y?: number;
			});
		};
		response: MastodonMediaUpdateResponse;
	};
	"GET /api/v1/linkedin/account/me": {
		query: {
			channelId: string;
		};
		response: LinkedinUserGetMeResponse;
	};
	"POST /api/v1/linkedin/account/me": {
		body: LinkedinGetMeInput;
		response: LinkedinUserGetMeResponse;
	};
	"GET /api/v1/linkedin/account/overview": {
		query: {
			channelId: string;
			identifier?: string;
		};
		response: LinkedinUserOverviewResponse;
	};
	"POST /api/v1/linkedin/account/overview": {
		body: LinkedinUserOverviewInput;
		response: LinkedinUserOverviewResponse;
	};
	"GET /api/v1/linkedin/posts/item": {
		query: {
			channelId: string;
			postId: string;
			enrichMedia?: boolean;
		};
		response: LinkedinPostGetResponse;
	};
	"POST /api/v1/linkedin/posts/get": {
		body: LinkedinGetPostsInput;
		response: LinkedinPostGetResponse;
	};
	"GET /api/v1/linkedin/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: LinkedinPostListResponse;
	};
	"POST /api/v1/linkedin/posts/list": {
		body: LinkedinListPostsInput;
		response: LinkedinPostListResponse;
	};
	"POST /api/v1/linkedin/posts/delete": {
		body: LinkedinDeletePostsInput;
		response: LinkedinPostDeleteResponse;
	};
	"POST /api/v1/linkedin/posts/update": {
		body: LinkedinUpdatePostInput;
		response: LinkedinPostUpdateResponse;
	};
	"POST /api/v1/linkedin/posts/reshare": {
		body: LinkedinResharePostInput;
		response: LinkedinPostReshareResponse;
	};
	"GET /api/v1/linkedin/posts/overview": {
		query: {
			channelId: string;
			postUrn: string;
			urn?: string;
			preferLifetime?: boolean;
		};
		response: LinkedinPostOverviewResponse;
	};
	"POST /api/v1/linkedin/posts/overview": {
		body: LinkedinPostOverviewInput;
		response: LinkedinPostOverviewResponse;
	};
	"POST /api/v1/linkedin/posts/comments/create": {
		body: LinkedinCreateCommentInput;
		response: LinkedinPostCommentCreateResponse;
	};
	"POST /api/v1/linkedin/posts/comments/delete": {
		body: LinkedinDeleteCommentInput;
		response: LinkedinPostCommentDeleteResponse;
	};
	"GET /api/v1/linkedin/posts/comments/item": {
		query: {
			channelId: string;
			targetUrn: string;
			commentId?: string;
			start?: number;
			count?: number;
		};
		response: LinkedinPostCommentGetResponse;
	};
	"POST /api/v1/linkedin/posts/comments/get": {
		body: LinkedinCommentsLookupInput;
		response: LinkedinPostCommentGetResponse;
	};
	"GET /api/v1/linkedin/posts/comments/replies": {
		query: {
			channelId: string;
			commentUrn: string;
			start?: number;
			count?: number;
		};
		response: LinkedinPostCommentRepliesResponse;
	};
	"POST /api/v1/linkedin/posts/comments/replies": {
		body: LinkedinCommentRepliesInput;
		response: LinkedinPostCommentRepliesResponse;
	};
	"POST /api/v1/linkedin/posts/comments/update": {
		body: LinkedinUpdateCommentInput;
		response: LinkedinPostCommentUpdateResponse;
	};
	"POST /api/v1/linkedin/media/get": {
		body: LinkedinMediaLookupInput;
		response: LinkedinMediaGetResponse;
	};
	"POST /api/v1/linkedin/organizations/get": {
		body: LinkedinOrganizationsLookupInput;
		response: LinkedinOrganizationGetResponse;
	};
	"GET /api/v1/linkedin/organizations/find": {
		query: {
			channelId: string;
			vanityName: string;
		};
		response: LinkedinOrganizationFindResponse;
	};
	"POST /api/v1/linkedin/organizations/find": {
		body: LinkedinOrganizationByVanityInput;
		response: LinkedinOrganizationFindResponse;
	};
	"GET /api/v1/linkedin/organizations/find/parent": {
		query: {
			channelId: string;
			parentUrn: string;
		};
		response: LinkedinOrganizationFindParentResponse;
	};
	"POST /api/v1/linkedin/organizations/find/parent": {
		body: LinkedinOrganizationByParentInput;
		response: LinkedinOrganizationFindParentResponse;
	};
	"GET /api/v1/linkedin/organizations/followers/count": {
		query: {
			channelId: string;
			organizationUrn: string;
		};
		response: LinkedinOrganizationFollowersCountResponse;
	};
	"POST /api/v1/linkedin/organizations/followers/count": {
		body: LinkedinOrganizationFollowerCountInput;
		response: LinkedinOrganizationFollowersCountResponse;
	};
	"POST /api/v1/linkedin/organizations/role/request": {
		body: LinkedinOrganizationRoleRequestInput;
		response: LinkedinOrganizationRoleRequestResponse;
	};
	"GET /api/v1/instagram/account/me": {
		query: {
			channelId: string;
		};
		response: InstagramUserGetMeResponse;
	};
	"POST /api/v1/instagram/account/me": {
		body: InstagramBaseInput;
		response: InstagramUserGetMeResponse;
	};
	"GET /api/v1/instagram/conversations": {
		query: {
			channelId: string;
			limit?: number;
		};
		response: InstagramUserConversationsResponse;
	};
	"POST /api/v1/instagram/conversations": {
		body: InstagramListConversationsInput;
		response: InstagramUserConversationsResponse;
	};
	"GET /api/v1/instagram/conversations/messages": {
		query: {
			channelId: string;
			chatId: string;
		};
		response: InstagramUserMessagesResponse;
	};
	"POST /api/v1/instagram/conversations/messages": {
		body: InstagramMessagesInput;
		response: InstagramUserMessagesResponse;
	};
	"POST /api/v1/instagram/conversations/message/send": {
		body: InstagramSendMessageInput;
		response: InstagramUserMessageSendResponse;
	};
	"POST /api/v1/instagram/analytics": {
		body: InstagramAnalyticsInput;
		response: InstagramUserAnalyticsResponse;
	};
	"GET /api/v1/instagram/analytics/content": {
		query: {
			channelId: string;
		};
		response: InstagramUserAnalyticsContentResponse;
	};
	"POST /api/v1/instagram/analytics/content": {
		body: InstagramBaseInput;
		response: InstagramUserAnalyticsContentResponse;
	};
	"GET /api/v1/instagram/analytics/follower-growth": {
		query: {
			channelId: string;
		};
		response: InstagramUserAnalyticsFollowerGrowthResponse;
	};
	"POST /api/v1/instagram/analytics/follower-growth": {
		body: InstagramBaseInput;
		response: InstagramUserAnalyticsFollowerGrowthResponse;
	};
	"GET /api/v1/instagram/analytics/profile-activity": {
		query: {
			channelId: string;
		};
		response: InstagramUserAnalyticsProfileActivityResponse;
	};
	"POST /api/v1/instagram/analytics/profile-activity": {
		body: InstagramBaseInput;
		response: InstagramUserAnalyticsProfileActivityResponse;
	};
	"GET /api/v1/instagram/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: InstagramPostGetResponse;
	};
	"POST /api/v1/instagram/posts/get": {
		body: InstagramGetPostInput;
		response: InstagramPostGetResponse;
	};
	"GET /api/v1/instagram/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: InstagramPostListResponse;
	};
	"POST /api/v1/instagram/posts/list": {
		body: InstagramListPostsInput;
		response: InstagramPostListResponse;
	};
	"POST /api/v1/instagram/posts/comments/create": {
		body: InstagramCreateCommentInput;
		response: InstagramPostCommentCreateResponse;
	};
	"POST /api/v1/instagram/posts/comments/delete": {
		body: InstagramDeleteCommentInput;
		response: InstagramPostCommentDeleteResponse;
	};
	"POST /api/v1/instagram/posts/comments/hide": {
		body: InstagramHideCommentInput;
		response: InstagramPostCommentHideResponse;
	};
	"GET /api/v1/instagram/posts/comments/item": {
		query: {
			channelId: string;
			commentId: string;
		};
		response: InstagramPostCommentGetResponse;
	};
	"POST /api/v1/instagram/posts/comments/get": {
		body: InstagramCommentLookupInput;
		response: InstagramPostCommentGetResponse;
	};
	"GET /api/v1/instagram/posts/comments/replies": {
		query: {
			channelId: string;
			commentId: string;
		};
		response: InstagramPostCommentRepliesResponse;
	};
	"POST /api/v1/instagram/posts/comments/replies": {
		body: InstagramCommentLookupInput;
		response: InstagramPostCommentRepliesResponse;
	};
	"GET /api/v1/instagram/posts/publishing-limit": {
		query: {
			channelId: string;
		};
		response: InstagramPostPublishingLimitResponse;
	};
	"POST /api/v1/instagram/posts/publishing-limit": {
		body: InstagramBaseInput;
		response: InstagramPostPublishingLimitResponse;
	};
	"GET /api/v1/instagram/posts/analytics": {
		query: {
			channelId: string;
			postId: string;
			type: "post" | "reel" | "story";
		};
		response: InstagramPostAnalyticsResponse;
	};
	"POST /api/v1/instagram/posts/analytics": {
		body: InstagramPostAnalyticsInput;
		response: InstagramPostAnalyticsResponse;
	};
	"GET /api/v1/instagram/posts/media": {
		query: {
			channelId: string;
			postId: string;
		};
		response: InstagramPostMediaGetResponse;
	};
	"POST /api/v1/instagram/posts/media": {
		body: InstagramMediaLookupInput;
		response: InstagramPostMediaGetResponse;
	};
	"POST /api/v1/instagram/posts/metrics": {
		body: InstagramGetPostMetricsInput;
		response: InstagramPostMetricsGetResponse;
	};
	"GET /api/v1/bluesky/account/me": {
		query: {
			channelId: string;
		};
		response: BlueskyAuthUserGetMeResponse;
	};
	"POST /api/v1/bluesky/account/me": {
		body: BlueskyBaseInput;
		response: BlueskyAuthUserGetMeResponse;
	};
	"GET /api/v1/bluesky/lists": {
		query: {
			channelId: string;
		};
		response: BlueskyAuthUserListsResponse;
	};
	"POST /api/v1/bluesky/lists": {
		body: BlueskyBaseInput;
		response: BlueskyAuthUserListsResponse;
	};
	"POST /api/v1/bluesky/users/block": {
		body: BlueskyBlockInput;
		response: BlueskyUserBlockResponse;
	};
	"POST /api/v1/bluesky/users/unblock": {
		body: BlueskyUserActionInput;
		response: BlueskyUserUnblockResponse;
	};
	"POST /api/v1/bluesky/users/mute": {
		body: BlueskyUserActionInput;
		response: BlueskyUserMuteResponse;
	};
	"POST /api/v1/bluesky/users/unmute": {
		body: BlueskyUserActionInput;
		response: BlueskyUserUnmuteResponse;
	};
	"POST /api/v1/bluesky/mentions": {
		body: BlueskyMentionsInput;
		response: BlueskyUserMentionsResponse;
	};
	"GET /api/v1/bluesky/feeds": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: BlueskyUserFeedResponse;
	};
	"POST /api/v1/bluesky/feeds": {
		body: BlueskyListPostsInput;
		response: BlueskyUserFeedResponse;
	};
	"POST /api/v1/bluesky/conversations/message/send": {
		body: BlueskySendMessageInput;
		response: BlueskyUserMessageSendResponse;
	};
	"GET /api/v1/bluesky/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: BlueskyPostGetResponse;
	};
	"POST /api/v1/bluesky/posts/get": {
		body: BlueskyGetPostsInput;
		response: BlueskyPostGetResponse;
	};
	"GET /api/v1/bluesky/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: BlueskyPostListResponse;
	};
	"POST /api/v1/bluesky/posts/list": {
		body: BlueskyListPostsInput;
		response: BlueskyPostListResponse;
	};
	"POST /api/v1/bluesky/posts/delete": {
		body: BlueskyDeletePostsInput;
		response: BlueskyPostDeleteResponse;
	};
	"POST /api/v1/bluesky/posts/like": {
		body: BlueskyLikePostInput;
		response: BlueskyPostLikeResponse;
	};
	"POST /api/v1/bluesky/posts/repost": {
		body: BlueskyLikePostInput;
		response: BlueskyPostRepostResponse;
	};
	"POST /api/v1/bluesky/posts/global/find": {
		body: BlueskyFindPostsInput;
		response: BlueskyPostGlobalFindResponse;
	};
	"POST /api/v1/bluesky/posts/global/like": {
		body: BlueskyFindPostsInput;
		response: BlueskyPostGlobalLikeResponse;
	};
	"POST /api/v1/bluesky/posts/comments/create": {
		body: BlueskyCreateCommentInput;
		response: BlueskyPostCommentCreateResponse;
	};
	"POST /api/v1/bluesky/posts/comments/delete": {
		body: BlueskyDeleteCommentInput;
		response: BlueskyPostCommentDeleteResponse;
	};
	"POST /api/v1/bluesky/posts/comments/hide": {
		body: BlueskyHideCommentInput;
		response: BlueskyPostCommentHideResponse;
	};
	"POST /api/v1/bluesky/posts/comments/report": {
		body: BlueskyReportCommentInput;
		response: BlueskyPostCommentReportResponse;
	};
	"GET /api/v1/bluesky/posts/comments/item": {
		query: {
			channelId: string;
			externalPostId: string;
			depth?: number;
			directRepliesOnly?: boolean;
		};
		response: BlueskyPostCommentGetResponse;
	};
	"POST /api/v1/bluesky/posts/comments/get": {
		body: BlueskyGetCommentsInput;
		response: BlueskyPostCommentGetResponse;
	};
	"GET /api/v1/bluesky/conversations": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: BlueskyConversationListResponse;
	};
	"POST /api/v1/bluesky/conversations": {
		body: BlueskyConversationsInput;
		response: BlueskyConversationListResponse;
	};
	"GET /api/v1/bluesky/conversations/messages": {
		query: {
			channelId: string;
			conversationId: string;
			limit?: number;
			cursor?: string;
		};
		response: BlueskyConversationMessagesResponse;
	};
	"POST /api/v1/bluesky/conversations/messages": {
		body: BlueskyConversationMessagesInput;
		response: BlueskyConversationMessagesResponse;
	};
	"GET /api/v1/facebook/account/me": {
		query: {
			channelId: string;
		};
		response: FacebookUserGetMeResponse;
	};
	"POST /api/v1/facebook/account/me": {
		body: FacebookGetMeInput;
		response: FacebookUserGetMeResponse;
	};
	"GET /api/v1/facebook/account/picture": {
		query: {
			channelId: string;
			pageId?: string;
		};
		response: FacebookUserPictureResponse;
	};
	"POST /api/v1/facebook/account/picture": {
		body: FacebookPageScopedInput;
		response: FacebookUserPictureResponse;
	};
	"GET /api/v1/facebook/account/overview": {
		query: {
			channelId: string;
			pageId?: string;
		};
		response: FacebookUserOverviewResponse;
	};
	"POST /api/v1/facebook/account/overview": {
		body: FacebookPageScopedInput;
		response: FacebookUserOverviewResponse;
	};
	"GET /api/v1/facebook/analytics": {
		query: {
			channelId: string;
			id: string;
			since?: string;
			until?: string;
			period?: string;
			breakdown?: string;
			datePreset?: string;
			showDescriptionFromApiDoc?: boolean;
		};
		response: FacebookUserAnalyticsResponse;
	};
	"POST /api/v1/facebook/analytics": {
		body: FacebookAnalyticsInput;
		response: FacebookUserAnalyticsResponse;
	};
	"GET /api/v1/facebook/conversations": {
		query: {
			channelId: string;
			limit?: number;
		};
		response: FacebookUserConversationsResponse;
	};
	"POST /api/v1/facebook/conversations": {
		body: FacebookListConversationsInput;
		response: FacebookUserConversationsResponse;
	};
	"GET /api/v1/facebook/conversations/messages": {
		query: {
			channelId: string;
			chatId: string;
		};
		response: FacebookUserMessagesResponse;
	};
	"POST /api/v1/facebook/conversations/messages": {
		body: FacebookMessagesInput;
		response: FacebookUserMessagesResponse;
	};
	"POST /api/v1/facebook/conversations/message/send": {
		body: FacebookSendMessageInput;
		response: FacebookUserMessageSendResponse;
	};
	"GET /api/v1/facebook/conversations/item": {
		query: {
			channelId: string;
			conversationId: string;
		};
		response: FacebookUserConversationGetResponse;
	};
	"POST /api/v1/facebook/conversations/get": {
		body: FacebookConversationLookupInput;
		response: FacebookUserConversationGetResponse;
	};
	"GET /api/v1/facebook/conversations/list": {
		query: {
			channelId: string;
			pageId?: string;
		};
		response: FacebookUserConversationListResponse;
	};
	"POST /api/v1/facebook/conversations/list": {
		body: FacebookPageScopedInput;
		response: FacebookUserConversationListResponse;
	};
	"GET /api/v1/facebook/conversations/find": {
		query: {
			channelId: string;
			userId: string;
		};
		response: FacebookUserConversationFindResponse;
	};
	"POST /api/v1/facebook/conversations/find": {
		body: FacebookConversationFindInput;
		response: FacebookUserConversationFindResponse;
	};
	"GET /api/v1/facebook/conversations/owned": {
		query: {
			channelId: string;
			ownedOnly?: boolean;
		};
		response: FacebookUserConversationsOwnedResponse;
	};
	"POST /api/v1/facebook/conversations/owned": {
		body: FacebookConversationsOwnedInput;
		response: FacebookUserConversationsOwnedResponse;
	};
	"GET /api/v1/facebook/conversations/message/item": {
		query: {
			channelId: string;
			messageId: string;
		};
		response: FacebookUserMessageGetResponse;
	};
	"POST /api/v1/facebook/conversations/message/get": {
		body: FacebookMessageLookupInput;
		response: FacebookUserMessageGetResponse;
	};
	"POST /api/v1/facebook/conversations/message/send/media": {
		body: FacebookSendMediaInput;
		response: FacebookUserMessageSendMediaResponse;
	};
	"POST /api/v1/facebook/conversations/message/send/images": {
		body: FacebookSendImagesInput;
		response: FacebookUserMessageSendImagesResponse;
	};
	"GET /api/v1/facebook/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: FacebookPostGetResponse;
	};
	"POST /api/v1/facebook/posts/get": {
		body: FacebookGetPostInput;
		response: FacebookPostGetResponse;
	};
	"GET /api/v1/facebook/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: FacebookPostListResponse;
	};
	"POST /api/v1/facebook/posts/list": {
		body: FacebookListPostsInput;
		response: FacebookPostListResponse;
	};
	"POST /api/v1/facebook/posts/delete": {
		body: FacebookDeletePostsInput;
		response: FacebookPostDeleteResponse;
	};
	"GET /api/v1/facebook/posts/overview": {
		query: {
			channelId: string;
			postId: string;
			includeComments?: boolean;
			since?: string;
			until?: string;
			period?: string;
		};
		response: FacebookPostOverviewResponse;
	};
	"POST /api/v1/facebook/posts/overview": {
		body: FacebookPostOverviewInput;
		response: FacebookPostOverviewResponse;
	};
	"POST /api/v1/facebook/posts/analytics/video": {
		body: FacebookVideoAnalyticsInput;
		response: FacebookPostAnalyticsVideoResponse;
	};
	"POST /api/v1/facebook/posts/comments/create": {
		body: FacebookCreateCommentInput;
		response: FacebookPostCommentCreateResponse;
	};
	"POST /api/v1/facebook/posts/comments/delete": {
		body: FacebookCommentActionInput;
		response: FacebookPostCommentDeleteResponse;
	};
	"POST /api/v1/facebook/posts/comments/hide": {
		body: FacebookCommentActionInput;
		response: FacebookPostCommentHideResponse;
	};
	"GET /api/v1/fanvue/account/me": {
		query: {
			channelId: string;
		};
		response: FanvueMeResponse;
	};
	"POST /api/v1/fanvue/account/me": {
		body: FanvueApiBaseInput;
		response: FanvueMeResponse;
	};
	"GET /api/v1/fanvue/account/overview": {
		query: {
			channelId: string;
		};
		response: FanvueUserMeOverviewResponse;
	};
	"POST /api/v1/fanvue/account/overview": {
		body: FanvueApiBaseInput;
		response: FanvueUserMeOverviewResponse;
	};
	"GET /api/v1/fanvue/account": {
		query: {
			channelId: string;
		};
		response: FanvueUserAccountResponse;
	};
	"POST /api/v1/fanvue/account": {
		body: FanvueApiBaseInput;
		response: FanvueUserAccountResponse;
	};
	"GET /api/v1/fanvue/account/health": {
		query: {
			channelId: string;
		};
		response: FanvueUserAccountHealthResponse;
	};
	"POST /api/v1/fanvue/account/health": {
		body: FanvueApiBaseInput;
		response: FanvueUserAccountHealthResponse;
	};
	"GET /api/v1/fanvue/account/warnings": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
		};
		response: FanvueUserAccountWarningsResponse;
	};
	"POST /api/v1/fanvue/account/warnings": {
		body: {
			channelId: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueUserAccountWarningsResponse;
	};
	"GET /api/v1/fanvue/account/media/flagged": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
			status?: "in_review" | "removed";
		};
		response: FanvueUserAccountMediaFlaggedResponse;
	};
	"POST /api/v1/fanvue/account/media/flagged": {
		body: {
			channelId: string;
			page?: number;
			size?: number;
			status?: "in_review" | "removed";
			[key: string]: unknown;
		};
		response: FanvueUserAccountMediaFlaggedResponse;
	};
	"POST /api/v1/fanvue/fans/block": {
		body: FanvueUserActionApiInput;
		response: FanvueUserBlockResponse;
	};
	"POST /api/v1/fanvue/fans/unblock": {
		body: FanvueUserActionApiInput;
		response: FanvueUserUnblockResponse;
	};
	"POST /api/v1/fanvue/fans/mute": {
		body: FanvueUserActionApiInput;
		response: FanvueUserMuteResponse;
	};
	"POST /api/v1/fanvue/fans/unmute": {
		body: FanvueUserActionApiInput;
		response: FanvueUserUnmuteResponse;
	};
	"POST /api/v1/fanvue/subscriptions/price": {
		body: FanvueApiBaseInput;
		response: FanvueUserSubscriptionPriceUpdateResponse;
	};
	"GET /api/v1/fanvue/conversations/unread-count": {
		query: {
			channelId: string;
		};
		response: FanvueUserMessagesUnreadResponse;
	};
	"POST /api/v1/fanvue/conversations/unread-count": {
		body: FanvueApiBaseInput;
		response: FanvueUserMessagesUnreadResponse;
	};
	"GET /api/v1/fanvue/account/notifications": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
			eventType?: number;
		};
		response: FanvueUserNotificationsResponse;
	};
	"POST /api/v1/fanvue/account/notifications": {
		body: {
			channelId: string;
			limit?: number;
			cursor?: string;
			eventType?: number;
			[key: string]: unknown;
		};
		response: FanvueUserNotificationsResponse;
	};
	"GET /api/v1/fanvue/subscribers": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
		};
		response: FanvueSubscribersResponse;
	};
	"POST /api/v1/fanvue/subscribers": {
		body: FanvuePaginationApiInput;
		response: FanvueSubscribersResponse;
	};
	"GET /api/v1/fanvue/subscribers/item": {
		query: {
			channelId: string;
			userUuid: string;
		};
		response: FanvueUserSubscribersGetResponse;
	};
	"POST /api/v1/fanvue/subscribers/get": {
		body: FanvueUserUuidApiInput;
		response: FanvueUserSubscribersGetResponse;
	};
	"GET /api/v1/fanvue/followers": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
		};
		response: FanvueUserFollowersResponse;
	};
	"POST /api/v1/fanvue/followers": {
		body: {
			channelId: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueUserFollowersResponse;
	};
	"GET /api/v1/fanvue/subscribers/online": {
		query: {
			channelId: string;
			creatorUserUuid: string;
		};
		response: FanvueUserSubscribersOnlineResponse;
	};
	"POST /api/v1/fanvue/subscribers/online": {
		body: {
			channelId: string;
			creatorUserUuid: string;
			limit?: number;
			subscriberUuids?: string;
			[key: string]: unknown;
		};
		response: FanvueUserSubscribersOnlineResponse;
	};
	"GET /api/v1/fanvue/fans/blocked": {
		query: {
			channelId: string;
			creatorUserUuid: string;
			page?: number;
			size?: number;
		};
		response: FanvueUserBlockedResponse;
	};
	"POST /api/v1/fanvue/fans/blocked": {
		body: {
			channelId: string;
			creatorUserUuid: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueUserBlockedResponse;
	};
	"POST /api/v1/fanvue/posts/create": {
		body: FanvueCreatePostApiInput;
		response: FanvuePostCreateResponse;
	};
	"POST /api/v1/fanvue/posts/comments/create": {
		body: FanvueCreateCommentApiInput;
		response: FanvuePostCommentResponse;
	};
	"POST /api/v1/fanvue/posts/comments/delete": {
		body: FanvueDeleteCommentApiInput;
		response: FanvuePostCommentDeleteResponse;
	};
	"GET /api/v1/fanvue/posts": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
		};
		response: FanvuePostListResponse;
	};
	"POST /api/v1/fanvue/posts/list": {
		body: FanvueListPostsApiInput;
		response: FanvuePostListResponse;
	};
	"GET /api/v1/fanvue/posts/item": {
		query: {
			channelId: string;
			creatorUserUuid: string;
			uuid: string;
		};
		response: FanvuePostsGetResponse;
	};
	"POST /api/v1/fanvue/posts/get": {
		body: FanvueCreatorListUuidApiInput;
		response: FanvuePostsGetResponse;
	};
	"POST /api/v1/fanvue/posts/delete": {
		body: FanvueUuidApiInput;
		response: FanvuePostsDeleteResponse;
	};
	"POST /api/v1/fanvue/posts/update": {
		body: FanvueUuidApiInput;
		response: FanvuePostsUpdateResponse;
	};
	"POST /api/v1/fanvue/posts/pin": {
		body: FanvueUuidApiInput;
		response: FanvuePostsPinResponse;
	};
	"POST /api/v1/fanvue/posts/unpin": {
		body: FanvueUuidApiInput;
		response: FanvuePostsUnpinResponse;
	};
	"POST /api/v1/fanvue/posts/repost": {
		body: FanvueUuidApiInput;
		response: FanvuePostsRepostResponse;
	};
	"GET /api/v1/fanvue/posts/comments": {
		query: {
			channelId: string;
			creatorUserUuid: string;
			uuid: string;
			page?: number;
			size?: number;
		};
		response: FanvuePostsCommentsResponse;
	};
	"POST /api/v1/fanvue/posts/comments": {
		body: {
			channelId: string;
			creatorUserUuid: string;
			uuid: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvuePostsCommentsResponse;
	};
	"GET /api/v1/fanvue/posts/likes": {
		query: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
		};
		response: FanvuePostsLikesResponse;
	};
	"POST /api/v1/fanvue/posts/likes": {
		body: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvuePostsLikesResponse;
	};
	"GET /api/v1/fanvue/posts/tips": {
		query: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
		};
		response: FanvuePostsTipsResponse;
	};
	"POST /api/v1/fanvue/posts/tips": {
		body: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvuePostsTipsResponse;
	};
	"GET /api/v1/fanvue/conversations": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
		};
		response: FanvueChatListResponse;
	};
	"POST /api/v1/fanvue/conversations/list": {
		body: FanvuePaginationApiInput;
		response: FanvueChatListResponse;
	};
	"GET /api/v1/fanvue/conversations/messages": {
		query: {
			channelId: string;
			userUuid: string;
			page?: number;
			size?: number;
		};
		response: FanvueChatMessagesResponse;
	};
	"POST /api/v1/fanvue/conversations/messages": {
		body: FanvueMessagesApiInput;
		response: FanvueChatMessagesResponse;
	};
	"POST /api/v1/fanvue/conversations/message/send": {
		body: FanvueSendMessageApiInput;
		response: FanvueChatMessageSendResponse;
	};
	"POST /api/v1/fanvue/conversations/read": {
		body: FanvueUserActionApiInput;
		response: FanvueChatReadResponse;
	};
	"POST /api/v1/fanvue/conversations/unread": {
		body: FanvueUserActionApiInput;
		response: FanvueChatUnreadResponse;
	};
	"POST /api/v1/fanvue/conversations/create": {
		body: FanvueApiBaseInput;
		response: FanvueChatCreateResponse;
	};
	"GET /api/v1/fanvue/conversations/item": {
		query: {
			channelId: string;
			userUuid: string;
		};
		response: FanvueChatGetResponse;
	};
	"POST /api/v1/fanvue/conversations/get": {
		body: FanvueUserUuidApiInput;
		response: FanvueChatGetResponse;
	};
	"GET /api/v1/fanvue/conversations/message/item": {
		query: {
			channelId: string;
			userUuid: string;
			messageUuid: string;
		};
		response: FanvueChatMessageGetResponse;
	};
	"POST /api/v1/fanvue/conversations/message/get": {
		body: FanvueMessageApiInput;
		response: FanvueChatMessageGetResponse;
	};
	"POST /api/v1/fanvue/conversations/message/delete": {
		body: FanvueMessageApiInput;
		response: FanvueChatMessageDeleteResponse;
	};
	"POST /api/v1/fanvue/conversations/messages/batch": {
		body: {
			channelId: string;
			chatUuids: Array<string>;
			sinceMessageUuid?: string;
			limit?: number;
			[key: string]: unknown;
		};
		response: FanvueChatMessagesBatchResponse;
	};
	"GET /api/v1/fanvue/conversations/message/media": {
		query: {
			channelId: string;
			userUuid: string;
			messageUuid: string;
			mediaUuids: string;
		};
		response: FanvueChatMessageMediaResponse;
	};
	"POST /api/v1/fanvue/conversations/message/media": {
		body: {
			channelId: string;
			userUuid: string;
			messageUuid: string;
			mediaUuids: string;
			variants?: string;
			[key: string]: unknown;
		};
		response: FanvueChatMessageMediaResponse;
	};
	"GET /api/v1/fanvue/conversations/media": {
		query: {
			channelId: string;
			userUuid: string;
			cursor?: string;
			mediaType?: "image" | "video" | "audio" | "document";
			limit?: number;
		};
		response: FanvueChatMediaResponse;
	};
	"POST /api/v1/fanvue/conversations/media": {
		body: {
			channelId: string;
			userUuid: string;
			cursor?: string;
			mediaType?: "image" | "video" | "audio" | "document";
			limit?: number;
			[key: string]: unknown;
		};
		response: FanvueChatMediaResponse;
	};
	"POST /api/v1/fanvue/conversations/messages/statuses": {
		body: {
			channelId: string;
			userUuids: Array<string>;
			[key: string]: unknown;
		};
		response: FanvueChatMessagesStatusesResponse;
	};
	"POST /api/v1/fanvue/conversations/typing": {
		body: FanvueUserUuidApiInput;
		response: FanvueChatTypingResponse;
	};
	"GET /api/v1/fanvue/broadcasts": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
			includeDeleted?: boolean;
		};
		response: FanvueChatMassListResponse;
	};
	"POST /api/v1/fanvue/broadcasts/list": {
		body: {
			channelId: string;
			page?: number;
			size?: number;
			includeDeleted?: boolean;
			[key: string]: unknown;
		};
		response: FanvueChatMassListResponse;
	};
	"POST /api/v1/fanvue/broadcasts/update": {
		body: FanvueMessageUuidApiInput;
		response: FanvueChatMassUpdateResponse;
	};
	"POST /api/v1/fanvue/broadcasts/delete": {
		body: FanvueMessageUuidApiInput;
		response: FanvueChatMassDeleteResponse;
	};
	"GET /api/v1/fanvue/earnings": {
		query: {
			channelId: string;
		};
		response: FanvueInsightsEarningsResponse;
	};
	"POST /api/v1/fanvue/earnings": {
		body: {
			channelId: string;
			startDate?: string;
			endDate?: string;
			source?: Array<"all" | "affiliate" | "appStore" | "checkoutLink" | "fanExperience" | "mediaLink" | "message" | "post" | "referral" | "renewal" | "subscription" | "tip" | "giveaway" | "refund" | "chargeback">;
			transactionOrderIds?: Array<string>;
			cursor?: string;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueInsightsEarningsResponse;
	};
	"GET /api/v1/fanvue/earnings/percentile": {
		query: {
			channelId: string;
		};
		response: FanvueInsightsEarningsPercentileResponse;
	};
	"POST /api/v1/fanvue/earnings/percentile": {
		body: FanvueApiBaseInput;
		response: FanvueInsightsEarningsPercentileResponse;
	};
	"POST /api/v1/fanvue/fans/bulk": {
		body: {
			channelId: string;
			fanUuids: Array<string>;
			[key: string]: unknown;
		};
		response: FanvueInsightsFansBulkResponse;
	};
	"POST /api/v1/fanvue/fans/batch": {
		body: {
			channelId: string;
			userUuids: Array<string>;
			[key: string]: unknown;
		};
		response: FanvueInsightsFansBatchResponse;
	};
	"POST /api/v1/fanvue/fans/profiles/batch": {
		body: {
			channelId: string;
			userUuids: Array<string>;
			[key: string]: unknown;
		};
		response: FanvueInsightsFansProfilesBatchResponse;
	};
	"GET /api/v1/fanvue/fans/retention": {
		query: {
			channelId: string;
			periods?: number;
		};
		response: FanvueInsightsFansRetentionResponse;
	};
	"POST /api/v1/fanvue/fans/retention": {
		body: {
			channelId: string;
			periods?: number;
			[key: string]: unknown;
		};
		response: FanvueInsightsFansRetentionResponse;
	};
	"GET /api/v1/fanvue/earnings/spending": {
		query: {
			channelId: string;
		};
		response: FanvueInsightsSpendingResponse;
	};
	"POST /api/v1/fanvue/earnings/spending": {
		body: {
			channelId: string;
			startDate?: string;
			endDate?: string;
			source?: Array<"refund" | "chargeback">;
			cursor?: string;
			size?: number;
			fanUuid?: string;
			[key: string]: unknown;
		};
		response: FanvueInsightsSpendingResponse;
	};
	"GET /api/v1/fanvue/subscribers/insights": {
		query: {
			channelId: string;
		};
		response: FanvueInsightsSubscribersResponse;
	};
	"POST /api/v1/fanvue/subscribers/insights": {
		body: {
			channelId: string;
			startDate?: string;
			endDate?: string;
			cursor?: string;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueInsightsSubscribersResponse;
	};
	"GET /api/v1/fanvue/subscribers/top-spenders": {
		query: {
			channelId: string;
		};
		response: FanvueInsightsSubscribersTopSpendersResponse;
	};
	"POST /api/v1/fanvue/subscribers/top-spenders": {
		body: {
			channelId: string;
			startDate?: string;
			endDate?: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueInsightsSubscribersTopSpendersResponse;
	};
	"GET /api/v1/fanvue/subscribers/unsubscribe-reasons": {
		query: {
			channelId: string;
			periodStart?: string;
		};
		response: FanvueInsightsSubscribersUnsubscribeReasonsResponse;
	};
	"POST /api/v1/fanvue/subscribers/unsubscribe-reasons": {
		body: {
			channelId: string;
			periodStart?: string;
			[key: string]: unknown;
		};
		response: FanvueInsightsSubscribersUnsubscribeReasonsResponse;
	};
	"GET /api/v1/fanvue/earnings/summary": {
		query: {
			channelId: string;
			creatorUserUuid: string;
		};
		response: FanvueInsightsEarningsSummaryResponse;
	};
	"POST /api/v1/fanvue/earnings/summary": {
		body: {
			channelId: string;
			creatorUserUuid: string;
			startDate?: string;
			endDate?: string;
			granularity?: "day" | "week";
			timezone?: string;
			[key: string]: unknown;
		};
		response: FanvueInsightsEarningsSummaryResponse;
	};
	"GET /api/v1/fanvue/fans/insights": {
		query: {
			channelId: string;
			creatorUserUuid: string;
			userUuid: string;
		};
		response: FanvueInsightsFansResponse;
	};
	"POST /api/v1/fanvue/fans/insights": {
		body: FanvueCreatorUserUuidApiInput;
		response: FanvueInsightsFansResponse;
	};
	"POST /api/v1/fanvue/templates/create": {
		body: FanvueApiBaseInput;
		response: FanvueToolsTemplateCreateResponse;
	};
	"GET /api/v1/fanvue/templates/item": {
		query: {
			channelId: string;
			templateUuid: string;
		};
		response: FanvueToolsTemplateGetResponse;
	};
	"POST /api/v1/fanvue/templates/get": {
		body: FanvueTemplateApiInput;
		response: FanvueToolsTemplateGetResponse;
	};
	"GET /api/v1/fanvue/templates": {
		query: {
			channelId: string;
		};
		response: FanvueToolsTemplateListResponse;
	};
	"POST /api/v1/fanvue/templates/list": {
		body: {
			channelId: string;
			page?: number;
			size?: number;
			folderName?: string;
			[key: string]: unknown;
		};
		response: FanvueToolsTemplateListResponse;
	};
	"POST /api/v1/fanvue/templates/delete": {
		body: FanvueTemplateApiInput;
		response: FanvueToolsTemplateDeleteResponse;
	};
	"GET /api/v1/fanvue/templates/folders": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
		};
		response: FanvueToolsTemplateFoldersResponse;
	};
	"POST /api/v1/fanvue/templates/folders": {
		body: {
			channelId: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueToolsTemplateFoldersResponse;
	};
	"GET /api/v1/fanvue/automations": {
		query: {
			channelId: string;
		};
		response: FanvueToolsAutomationsResponse;
	};
	"POST /api/v1/fanvue/automations": {
		body: FanvueApiBaseInput;
		response: FanvueToolsAutomationsResponse;
	};
	"POST /api/v1/fanvue/automations/upsert": {
		body: FanvueTriggerApiInput;
		response: FanvueToolsAutomationsUpsertResponse;
	};
	"POST /api/v1/fanvue/automations/delete": {
		body: FanvueTriggerApiInput;
		response: FanvueToolsAutomationsDeleteResponse;
	};
	"POST /api/v1/fanvue/lists/create": {
		body: FanvueApiBaseInput;
		response: FanvueToolsListsCreateResponse;
	};
	"GET /api/v1/fanvue/lists": {
		query: {
			channelId: string;
		};
		response: FanvueToolsListsResponse;
	};
	"POST /api/v1/fanvue/lists": {
		body: {
			channelId: string;
			page?: number;
			size?: number;
			search?: string;
			[key: string]: unknown;
		};
		response: FanvueToolsListsResponse;
	};
	"POST /api/v1/fanvue/lists/update": {
		body: FanvueListUuidApiInput;
		response: FanvueToolsListsUpdateResponse;
	};
	"POST /api/v1/fanvue/lists/delete": {
		body: FanvueListUuidApiInput;
		response: FanvueToolsListsDeleteResponse;
	};
	"GET /api/v1/fanvue/lists/members": {
		query: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
		};
		response: FanvueToolsListsMembersResponse;
	};
	"POST /api/v1/fanvue/lists/members": {
		body: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueToolsListsMembersResponse;
	};
	"POST /api/v1/fanvue/lists/members/add": {
		body: FanvueListUuidApiInput;
		response: FanvueToolsListsMembersAddResponse;
	};
	"POST /api/v1/fanvue/lists/members/remove": {
		body: FanvueListMemberRemoveApiInput;
		response: FanvueToolsListsMembersRemoveResponse;
	};
	"GET /api/v1/fanvue/lists/smart": {
		query: {
			channelId: string;
		};
		response: FanvueToolsSmartListsResponse;
	};
	"POST /api/v1/fanvue/lists/smart": {
		body: FanvueApiBaseInput;
		response: FanvueToolsSmartListsResponse;
	};
	"GET /api/v1/fanvue/lists/smart/members": {
		query: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
		};
		response: FanvueToolsSmartListsMembersResponse;
	};
	"POST /api/v1/fanvue/lists/smart/members": {
		body: {
			channelId: string;
			uuid: string;
			page?: number;
			size?: number;
			[key: string]: unknown;
		};
		response: FanvueToolsSmartListsMembersResponse;
	};
	"GET /api/v1/fanvue/media/item": {
		query: {
			channelId: string;
			uuid: string;
		};
		response: FanvueMediaGetUuidResponse;
	};
	"POST /api/v1/fanvue/media/get": {
		body: {
			channelId: string;
			uuid: string;
			purchasedBy?: string;
			variants?: Array<"blurred" | "main" | "thumbnail" | "thumbnail_gallery">;
			[key: string]: unknown;
		};
		response: FanvueMediaGetUuidResponse;
	};
	"POST /api/v1/fanvue/media/delete": {
		body: FanvueUuidApiInput;
		response: FanvueMediaDeleteResponse;
	};
	"POST /api/v1/fanvue/media/update": {
		body: FanvueUuidApiInput;
		response: FanvueMediaUpdateResponse;
	};
	"GET /api/v1/fanvue/media/entitled": {
		query: {
			channelId: string;
			uuid: string;
			consumerId: string;
		};
		response: FanvueMediaEntitledResponse;
	};
	"POST /api/v1/fanvue/media/entitled": {
		body: {
			channelId: string;
			uuid: string;
			consumerId: string;
			variants?: Array<"blurred" | "main" | "thumbnail" | "thumbnail_gallery">;
			[key: string]: unknown;
		};
		response: FanvueMediaEntitledResponse;
	};
	"POST /api/v1/fanvue/media/grant": {
		body: FanvueUuidApiInput;
		response: FanvueMediaGrantResponse;
	};
	"POST /api/v1/fanvue/media/upload-sessions/create": {
		body: FanvueCreatorUuidApiInput;
		response: FanvueMediaUploadSessionCreateResponse;
	};
	"POST /api/v1/fanvue/media/upload-sessions/complete": {
		body: FanvueUploadCompleteApiInput;
		response: FanvueMediaUploadSessionCompleteResponse;
	};
	"POST /api/v1/fanvue/media/upload-sessions/part-url": {
		body: FanvueUploadPartApiInput;
		response: FanvueMediaUploadSessionPartUrlResponse;
	};
	"POST /api/v1/fanvue/media/links/create": {
		body: FanvueApiBaseInput;
		response: FanvueMediaLinksCreateResponse;
	};
	"GET /api/v1/fanvue/media/links": {
		query: {
			channelId: string;
		};
		response: FanvueMediaLinksResponse;
	};
	"POST /api/v1/fanvue/media/links": {
		body: FanvueApiBaseInput;
		response: FanvueMediaLinksResponse;
	};
	"POST /api/v1/fanvue/media/links/delete": {
		body: FanvueUuidApiInput;
		response: FanvueMediaLinksDeleteResponse;
	};
	"GET /api/v1/fanvue/media/links/purchase-status": {
		query: {
			channelId: string;
			uuid: string;
		};
		response: FanvueMediaLinksPurchaseStatusResponse;
	};
	"POST /api/v1/fanvue/media/links/purchase-status": {
		body: FanvueUuidApiInput;
		response: FanvueMediaLinksPurchaseStatusResponse;
	};
	"GET /api/v1/fanvue/vault": {
		query: {
			channelId: string;
			page?: number;
			size?: number;
		};
		response: FanvueVaultResponse;
	};
	"POST /api/v1/fanvue/vault": {
		body: FanvueVaultListApiInput;
		response: FanvueVaultResponse;
	};
	"POST /api/v1/fanvue/vault/media": {
		body: FanvueVaultMediaApiInput;
		response: FanvueVaultMediaResponse;
	};
	"POST /api/v1/fanvue/vault/media/bulk": {
		body: FanvueBulkMediaApiInput;
		response: FanvueVaultMediaGetBulkResponse;
	};
	"POST /api/v1/fanvue/vault/folders/create": {
		body: FanvueCreateFolderApiInput;
		response: FanvueVaultFolderCreateResponse;
	};
	"POST /api/v1/fanvue/vault/folders/get": {
		body: FanvueFolderApiInput;
		response: FanvueVaultFolderGetResponse;
	};
	"POST /api/v1/fanvue/vault/folders/rename": {
		body: FanvueFolderApiInput;
		response: FanvueVaultFolderRenameResponse;
	};
	"POST /api/v1/fanvue/vault/folders/delete": {
		body: FanvueFolderApiInput;
		response: FanvueVaultFolderDeleteResponse;
	};
	"POST /api/v1/fanvue/vault/folders/media/attach": {
		body: FanvueFolderApiInput;
		response: FanvueVaultFolderMediaAttachResponse;
	};
	"POST /api/v1/fanvue/vault/folders/media/detach": {
		body: FanvueFolderMediaApiInput;
		response: FanvueVaultFolderMediaDetachResponse;
	};
	"POST /api/v1/fanvue/vault/folders/media/update": {
		body: FanvueFolderMediaApiInput;
		response: FanvueVaultFolderMediaUpdateResponse;
	};
	"GET /api/v1/fanvue/collections": {
		query: {
			channelId: string;
		};
		response: FanvueCollectionsResponse;
	};
	"POST /api/v1/fanvue/collections": {
		body: FanvueApiBaseInput;
		response: FanvueCollectionsResponse;
	};
	"POST /api/v1/fanvue/collections/create": {
		body: FanvueApiBaseInput;
		response: FanvueCollectionsCreateResponse;
	};
	"POST /api/v1/fanvue/collections/rename": {
		body: FanvueUuidApiInput;
		response: FanvueCollectionsRenameResponse;
	};
	"POST /api/v1/fanvue/collections/delete": {
		body: FanvueUuidApiInput;
		response: FanvueCollectionsDeleteResponse;
	};
	"GET /api/v1/fansly/account/me": {
		query: {
			channelId: string;
		};
		response: FanslyMeResponse;
	};
	"POST /api/v1/fansly/account/me": {
		body: FanslyApiBaseInput;
		response: FanslyMeResponse;
	};
	"GET /api/v1/fansly/tip-goals": {
		query: {
			channelId: string;
			id?: string;
		};
		response: FanslyTipGoalsResponse;
	};
	"POST /api/v1/fansly/tip-goals": {
		body: FanslyTipGoalsApiInput;
		response: FanslyTipGoalsResponse;
	};
	"POST /api/v1/fansly/tip-goals/create": {
		body: FanslyCreateTipGoalApiInput;
		response: FanslyCreateTipGoalResponse;
	};
	"POST /api/v1/fansly/fans/block": {
		body: FanslyUserTargetApiInput;
		response: FanslyBlockResponse;
	};
	"POST /api/v1/fansly/fans/unblock": {
		body: FanslyUserTargetApiInput;
		response: FanslyUnblockResponse;
	};
	"POST /api/v1/fansly/fans/mute": {
		body: FanslyUserTargetApiInput;
		response: FanslyMuteResponse;
	};
	"POST /api/v1/fansly/fans/unmute": {
		body: FanslyUserTargetApiInput;
		response: FanslyUnmuteResponse;
	};
	"POST /api/v1/fansly/fans/vip": {
		body: FanslyUserTargetApiInput;
		response: FanslyVipResponse;
	};
	"POST /api/v1/fansly/fans/unvip": {
		body: FanslyUserTargetApiInput;
		response: FanslyUnvipResponse;
	};
	"POST /api/v1/fansly/fans/report": {
		body: FanslyReportApiInput;
		response: FanslyReportResponse;
	};
	"GET /api/v1/fansly/followers": {
		query: {
			channelId: string;
			before?: string;
			after?: string;
			limit?: number;
			offset?: number;
			lastSeenAfter?: string;
		};
		response: FanslyFollowersResponse;
	};
	"POST /api/v1/fansly/followers": {
		body: FanslyFollowersApiInput;
		response: FanslyFollowersResponse;
	};
	"POST /api/v1/fansly/posts/delete": {
		body: FanslyDeletePostApiInput;
		response: FanslyDeletePostResponse;
	};
	"GET /api/v1/fansly/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: FanslyListPostsResponse;
	};
	"POST /api/v1/fansly/posts/list": {
		body: FanslyListPostsApiInput;
		response: FanslyListPostsResponse;
	};
	"POST /api/v1/fansly/posts/comments/create": {
		body: FanslyCreateCommentApiInput;
		response: FanslyCreateCommentResponse;
	};
	"POST /api/v1/fansly/posts/comments/delete": {
		body: FanslyDeleteCommentApiInput;
		response: FanslyDeleteCommentResponse;
	};
	"POST /api/v1/fansly/posts/edit": {
		body: FanslyEditPostApiInput;
		response: FanslyEditPostResponse;
	};
	"POST /api/v1/fansly/posts/reply/create": {
		body: FanslyCreateReplyApiInput;
		response: FanslyCreateReplyResponse;
	};
	"POST /api/v1/fansly/posts/schedule": {
		body: FanslySchedulePostApiInput;
		response: FanslySchedulePostResponse;
	};
	"GET /api/v1/fansly/posts/scheduled": {
		query: {
			channelId: string;
		};
		response: FanslyScheduledPostsResponse;
	};
	"POST /api/v1/fansly/posts/scheduled/list": {
		body: FanslyApiBaseInput;
		response: FanslyScheduledPostsResponse;
	};
	"POST /api/v1/fansly/posts/scheduled/cancel": {
		body: FanslyCancelScheduledPostApiInput;
		response: FanslyCancelScheduledPostResponse;
	};
	"GET /api/v1/fansly/posts/timeline/home": {
		query: {
			channelId: string;
			mode?: number;
			before?: string;
			after?: string;
		};
		response: FanslyHomeTimelineResponse;
	};
	"POST /api/v1/fansly/posts/timeline/home": {
		body: FanslyHomeTimelineApiInput;
		response: FanslyHomeTimelineResponse;
	};
	"GET /api/v1/fansly/posts/timeline/list": {
		query: {
			channelId: string;
			listId: string;
			before?: string;
			after?: string;
		};
		response: FanslyListTimelineResponse;
	};
	"POST /api/v1/fansly/posts/timeline/list": {
		body: FanslyListTimelineApiInput;
		response: FanslyListTimelineResponse;
	};
	"POST /api/v1/fansly/posts/like": {
		body: FanslyPostIdApiInput;
		response: FanslyLikePostResponse;
	};
	"POST /api/v1/fansly/posts/unlike": {
		body: FanslyPostIdApiInput;
		response: FanslyUnlikePostResponse;
	};
	"GET /api/v1/fansly/vault": {
		query: {
			channelId: string;
		};
		response: FanslyVaultResponse;
	};
	"POST /api/v1/fansly/vault": {
		body: FanslyVaultApiInput;
		response: FanslyVaultResponse;
	};
	"GET /api/v1/fansly/vault/folders": {
		query: {
			channelId: string;
			vaultId: string;
		};
		response: FanslyVaultAlbumResponse;
	};
	"POST /api/v1/fansly/vault/folders": {
		body: FanslyVaultAlbumApiInput;
		response: FanslyVaultAlbumResponse;
	};
	"POST /api/v1/fansly/media/get": {
		body: FanslyMediaGetApiInput;
		response: FanslyMediaGetResponse;
	};
	"POST /api/v1/fansly/media/account/get": {
		body: FanslyMediaAccountGetApiInput;
		response: FanslyMediaAccountGetResponse;
	};
	"POST /api/v1/fansly/media/bundles/get": {
		body: FanslyMediaBundlesGetApiInput;
		response: FanslyMediaBundlesGetResponse;
	};
	"POST /api/v1/fansly/media/permissions/update": {
		body: FanslyUpdateMediaPermissionsApiInput;
		response: FanslyMediaPermissionsUpdateResponse;
	};
	"POST /api/v1/fansly/media/purchase-history": {
		body: FanslyMediaPurchaseHistoryApiInput;
		response: FanslyMediaPurchaseHistoryResponse;
	};
	"GET /api/v1/fansly/media/offers/location": {
		query: {
			channelId: string;
			locationId: string;
			locationType?: number;
			accountId?: string;
			mediaType?: string;
			before?: string;
			after?: string;
			limit?: number;
			offset?: number;
		};
		response: FanslyMediaOffersByLocationResponse;
	};
	"POST /api/v1/fansly/media/offers/location": {
		body: FanslyMediaOffersByLocationApiInput;
		response: FanslyMediaOffersByLocationResponse;
	};
	"POST /api/v1/fansly/media/delete": {
		body: FanslyMediaDeleteApiInput;
		response: FanslyMediaDeleteResponse;
	};
	"POST /api/v1/fansly/vault/folders/create": {
		body: FanslyVaultAlbumCreateApiInput;
		response: FanslyVaultAlbumCreateResponse;
	};
	"GET /api/v1/fansly/walls": {
		query: {
			channelId: string;
		};
		response: FanslyWallsResponse;
	};
	"POST /api/v1/fansly/walls": {
		body: FanslyWallsApiInput;
		response: FanslyWallsResponse;
	};
	"POST /api/v1/fansly/walls/create": {
		body: FanslyCreateWallApiInput;
		response: FanslyWallCreateResponse;
	};
	"POST /api/v1/fansly/walls/order": {
		body: FanslyWallOrderApiInput;
		response: FanslyWallOrderResponse;
	};
	"POST /api/v1/fansly/walls/delete": {
		body: FanslyWallDeleteApiInput;
		response: FanslyWallDeleteResponse;
	};
	"POST /api/v1/fansly/walls/posts/add": {
		body: FanslyWallPostAddApiInput;
		response: FanslyWallPostAddResponse;
	};
	"POST /api/v1/fansly/walls/posts/remove": {
		body: FanslyWallPostRemoveApiInput;
		response: FanslyWallPostRemoveResponse;
	};
	"GET /api/v1/fansly/conversations/unread-count": {
		query: {
			channelId: string;
			limit?: number;
			before?: string;
			after?: string;
			groupId?: string;
		};
		response: FanslyUnreadMessagesResponse;
	};
	"POST /api/v1/fansly/conversations/unread-count": {
		body: FanslyMessagesUnreadApiInput;
		response: FanslyUnreadMessagesResponse;
	};
	"POST /api/v1/fansly/conversations/messages/ack": {
		body: FanslyAckMessagesApiInput;
		response: FanslyAckMessagesResponse;
	};
	"GET /api/v1/fansly/conversations/messages": {
		query: {
			channelId: string;
			limit?: number;
			offset?: number;
			sortOrder?: number;
			subscriptionTierId?: string;
			flags?: number;
		};
		response: FanslyConversationsResponse;
	};
	"POST /api/v1/fansly/conversations/messages": {
		body: FanslyConversationsApiInput;
		response: FanslyConversationsResponse;
	};
	"GET /api/v1/fansly/conversations/message": {
		query: {
			channelId: string;
			limit?: number;
			before?: string;
			after?: string;
			groupId?: string;
		};
		response: FanslyChatMessagesResponse;
	};
	"POST /api/v1/fansly/conversations/message": {
		body: FanslyMessagesUnreadApiInput;
		response: FanslyChatMessagesResponse;
	};
	"POST /api/v1/fansly/conversations/typing": {
		body: FanslyTypingApiInput;
		response: FanslyTypingResponse;
	};
	"POST /api/v1/fansly/conversations/message/send": {
		body: FanslySendMessageApiInput;
		response: FanslySendMessageResponse;
	};
	"POST /api/v1/fansly/conversations/message/delete": {
		body: FanslyMessageDeleteApiInput;
		response: FanslyDeleteMessageResponse;
	};
	"POST /api/v1/fansly/conversations/messages/batch": {
		body: FanslyMessageBatchApiInput;
		response: FanslyMessageBatchResponse;
	};
	"POST /api/v1/fansly/conversations/message/like": {
		body: FanslyMessageLikeApiInput;
		response: FanslyLikeMessageResponse;
	};
	"POST /api/v1/fansly/conversations/message/unlike": {
		body: FanslyMessageLikeApiInput;
		response: FanslyUnlikeMessageResponse;
	};
	"POST /api/v1/fansly/conversations/typing/announce": {
		body: FanslyGroupApiInput;
		response: FanslyAnnounceTypingResponse;
	};
	"GET /api/v1/fansly/broadcasts": {
		query: {
			channelId: string;
		};
		response: FanslyBroadcastListResponse;
	};
	"POST /api/v1/fansly/broadcasts/list": {
		body: FanslyApiBaseInput;
		response: FanslyBroadcastListResponse;
	};
	"POST /api/v1/fansly/broadcasts/update": {
		body: FanslyBroadcastEditApiInput;
		response: FanslyBroadcastEditResponse;
	};
	"POST /api/v1/fansly/broadcasts/cancel": {
		body: FanslyBroadcastCancelApiInput;
		response: FanslyBroadcastCancelResponse;
	};
	"GET /api/v1/fansly/subscribers": {
		query: {
			channelId: string;
			limit?: number;
			offset?: number;
			tierId?: string;
		};
		response: FanslySubscribersResponse;
	};
	"POST /api/v1/fansly/subscribers": {
		body: FanslySubscribersListApiInput;
		response: FanslySubscribersResponse;
	};
	"GET /api/v1/fansly/subscribers/details": {
		query: {
			channelId: string;
			subscriberId: string;
		};
		response: FanslySubscriberDetailsResponse;
	};
	"POST /api/v1/fansly/subscribers/details": {
		body: FanslySubscriberDetailsApiInput;
		response: FanslySubscriberDetailsResponse;
	};
	"POST /api/v1/fansly/subscribers/update": {
		body: FanslySubscriberUpdateApiInput;
		response: FanslySubscriberUpdateResponse;
	};
	"POST /api/v1/fansly/fans/notes/create": {
		body: FanslyCreateNoteApiInput;
		response: FanslyCreateNoteResponse;
	};
	"POST /api/v1/fansly/fans/notes/delete": {
		body: FanslyDeleteNoteApiInput;
		response: FanslyDeleteNoteResponse;
	};
	"GET /api/v1/fansly/subscriptions/active": {
		query: {
			channelId: string;
			limit?: number;
			offset?: number;
		};
		response: FanslyMySubscriptionsResponse;
	};
	"POST /api/v1/fansly/subscriptions/active": {
		body: FanslySubscriptionsMyApiInput;
		response: FanslyMySubscriptionsResponse;
	};
	"GET /api/v1/fansly/subscriptions/tiers": {
		query: {
			channelId: string;
		};
		response: FanslyTiersResponse;
	};
	"POST /api/v1/fansly/subscriptions/tiers": {
		body: FanslyTiersApiInput;
		response: FanslyTiersResponse;
	};
	"POST /api/v1/fansly/subscriptions/tiers/create": {
		body: FanslyTierCreateApiInput;
		response: FanslyTierCreateResponse;
	};
	"POST /api/v1/fansly/subscriptions/tiers/edit": {
		body: FanslyTierEditApiInput;
		response: FanslyTierEditResponse;
	};
	"POST /api/v1/fansly/subscriptions/tiers/delete": {
		body: FanslyTierDeleteApiInput;
		response: FanslyTierDeleteResponse;
	};
	"GET /api/v1/fansly/wallet": {
		query: {
			channelId: string;
		};
		response: FanslyWalletResponse;
	};
	"POST /api/v1/fansly/wallet": {
		body: FanslyWalletApiInput;
		response: FanslyWalletResponse;
	};
	"GET /api/v1/fansly/wallet/list": {
		query: {
			channelId: string;
		};
		response: FanslyWalletsResponse;
	};
	"POST /api/v1/fansly/wallet/list": {
		body: FanslyWalletsApiInput;
		response: FanslyWalletsResponse;
	};
	"GET /api/v1/fansly/wallet/transactions": {
		query: {
			channelId: string;
			before?: string;
			after?: string;
			limit?: number;
			offset?: number;
		};
		response: FanslyWalletTransactionsResponse;
	};
	"POST /api/v1/fansly/wallet/transactions": {
		body: FanslyWalletTransactionsApiInput;
		response: FanslyWalletTransactionsResponse;
	};
	"GET /api/v1/fansly/earnings/summary": {
		query: {
			channelId: string;
		};
		response: FanslyEarningsSummaryResponse;
	};
	"POST /api/v1/fansly/earnings/summary": {
		body: FanslyEarningsSummaryApiInput;
		response: FanslyEarningsSummaryResponse;
	};
	"GET /api/v1/fansly/earnings/transactions": {
		query: {
			channelId: string;
			before?: string;
			after?: string;
			limit?: number;
			offset?: number;
		};
		response: FanslyEarningsTransactionsResponse;
	};
	"POST /api/v1/fansly/earnings/transactions": {
		body: FanslyWalletTransactionsApiInput;
		response: FanslyEarningsTransactionsResponse;
	};
	"GET /api/v1/fansly/earnings/stats": {
		query: {
			channelId: string;
			before?: string;
			after?: string;
		};
		response: FanslyEarningsStatsResponse;
	};
	"POST /api/v1/fansly/earnings/stats": {
		body: FanslyEarningsStatsApiInput;
		response: FanslyEarningsStatsResponse;
	};
	"GET /api/v1/fansly/earnings/stats/monthly": {
		query: {
			channelId: string;
			before?: string;
			after?: string;
		};
		response: FanslyEarningsStatsMonthlyResponse;
	};
	"POST /api/v1/fansly/earnings/stats/monthly": {
		body: FanslyEarningsStatsApiInput;
		response: FanslyEarningsStatsMonthlyResponse;
	};
	"POST /api/v1/fansly/analytics": {
		body: FanslyAnalyticsApiInput;
		response: FanslyAnalyticsResponse;
	};
	"GET /api/v1/fansly/analytics/media-offer": {
		query: {
			channelId: string;
			mediaOfferId: string;
			afterDate: number;
			beforeDate: number;
			period?: number;
		};
		response: FanslyMediaOfferStatsResponse;
	};
	"POST /api/v1/fansly/analytics/media-offer": {
		body: FanslyAnalyticsMediaOfferApiInput;
		response: FanslyMediaOfferStatsResponse;
	};
	"GET /api/v1/fansly/analytics/media-offer/new": {
		query: {
			channelId: string;
			mediaOfferId: string;
			afterDate: number;
			beforeDate: number;
			period?: number;
		};
		response: FanslyMediaOfferStatsNewResponse;
	};
	"POST /api/v1/fansly/analytics/media-offer/new": {
		body: FanslyAnalyticsMediaOfferApiInput;
		response: FanslyMediaOfferStatsNewResponse;
	};
	"GET /api/v1/fansly/analytics/broadcast": {
		query: {
			channelId: string;
			before?: string;
			limit?: number;
			broadcastId?: string;
		};
		response: FanslyBroadcastStatsResponse;
	};
	"POST /api/v1/fansly/analytics/broadcast": {
		body: FanslyAnalyticsBroadcastApiInput;
		response: FanslyBroadcastStatsResponse;
	};
	"GET /api/v1/fansly/analytics/broadcast/deleted": {
		query: {
			channelId: string;
			before?: string;
			limit?: number;
			broadcastId?: string;
		};
		response: FanslyDeletedBroadcastStatsResponse;
	};
	"POST /api/v1/fansly/analytics/broadcast/deleted": {
		body: FanslyDeletedBroadcastStatsApiInput;
		response: FanslyDeletedBroadcastStatsResponse;
	};
	"GET /api/v1/fansly/analytics/media/detail": {
		query: {
			channelId: string;
			mediaOfferId: string;
			source?: number;
			after?: number;
			before?: number;
		};
		response: FanslyCreatorMediaStatsResponse;
	};
	"POST /api/v1/fansly/analytics/media/detail": {
		body: FanslyCreatorMediaStatsApiInput;
		response: FanslyCreatorMediaStatsResponse;
	};
	"GET /api/v1/fansly/analytics/media/top": {
		query: {
			channelId: string;
			source?: number;
			mediaType?: number;
			after?: number;
			before?: number;
			orderBy?: "views" | "uniqueViewers" | "watchMs" | "completedViews";
			limit?: number;
		};
		response: FanslyCreatorTopMediaStatsResponse;
	};
	"POST /api/v1/fansly/analytics/media/top": {
		body: FanslyCreatorTopMediaStatsApiInput;
		response: FanslyCreatorTopMediaStatsResponse;
	};
	"GET /api/v1/fansly/lists": {
		query: {
			channelId: string;
			itemId?: string;
		};
		response: FanslyAccountListsResponse;
	};
	"POST /api/v1/fansly/lists": {
		body: FanslyAccountListsApiInput;
		response: FanslyAccountListsResponse;
	};
	"POST /api/v1/fansly/lists/create": {
		body: FanslyCreateListApiInput;
		response: FanslyCreateListResponse;
	};
	"POST /api/v1/fansly/fans/search": {
		body: FanslySearchUsersApiInput;
		response: FanslySearchUsersResponse;
	};
	"POST /api/v1/fansly/fans/search/account": {
		body: FanslySearchUsersAccountApiInput;
		response: FanslySearchUsersAccountResponse;
	};
	"GET /api/v1/onlyfans/account/me": {
		query: {
			channelId: string;
		};
		response: OnlyfansMeResponse;
	};
	"POST /api/v1/onlyfans/account/me": {
		body: OnlyfansBaseInput;
		response: OnlyfansMeResponse;
	};
	"GET /api/v1/onlyfans/subscribers/count": {
		query: {
			channelId: string;
		};
		response: OnlyfansSubscribersCountResponse;
	};
	"GET /api/v1/onlyfans/posts": {
		query: {
			channelId: string;
			limit?: number;
			beforePublishTime?: string;
		};
		response: {
			success: boolean;
			data: {
				list: Array<{
					id: number;
					rawText?: string;
					text?: string;
					postedAt?: string;
					mediaCount?: number;
					favoritesCount?: number;
					tipsAmount?: string;
					[key: string]: unknown;
				}>;
				headMarker?: string;
				tailMarker?: string;
				hasMore?: boolean;
				syncInProcess?: boolean;
				counters?: Record<string, unknown>;
				[key: string]: unknown;
			};
		};
	};
	"POST /api/v1/onlyfans/posts/list": {
		body: {
			channelId: string;
			limit?: number;
			beforePublishTime?: string;
		};
		response: {
			success: boolean;
			data: {
				list: Array<{
					id: number;
					rawText?: string;
					text?: string;
					postedAt?: string;
					mediaCount?: number;
					favoritesCount?: number;
					tipsAmount?: string;
					[key: string]: unknown;
				}>;
				headMarker?: string;
				tailMarker?: string;
				hasMore?: boolean;
				syncInProcess?: boolean;
				counters?: Record<string, unknown>;
				[key: string]: unknown;
			};
		};
	};
	"GET /api/v1/onlyfans/posts/scheduled": {
		query: {
			channelId: string;
			"filter[publishDate]": string;
			"filter[publishDateEnd]": string;
			"filter[timeZone]"?: string;
			limit?: number;
			offset?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<{
					id: number;
					type: string;
					publishDateTime: string;
					createdDateTime: string;
					entity: {
						id: number;
						rawText?: string;
						text?: string;
						postedAt?: string;
						mediaCount?: number;
						favoritesCount?: number;
						tipsAmount?: string;
						[key: string]: unknown;
					};
					[key: string]: unknown;
				}>;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"POST /api/v1/onlyfans/posts/scheduled/list": {
		body: {
			channelId: string;
			"filter[publishDate]": string;
			"filter[publishDateEnd]": string;
			"filter[timeZone]"?: string;
			limit?: number;
			offset?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<{
					id: number;
					type: string;
					publishDateTime: string;
					createdDateTime: string;
					entity: {
						id: number;
						rawText?: string;
						text?: string;
						postedAt?: string;
						mediaCount?: number;
						favoritesCount?: number;
						tipsAmount?: string;
						[key: string]: unknown;
					};
					[key: string]: unknown;
				}>;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"GET /api/v1/onlyfans/schedules/calendar": {
		query: {
			channelId: string;
			"filter[publishDate]": string;
			"filter[publishDateEnd]": string;
			"filter[timeZone]"?: string;
			limit?: number;
			offset?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<{
					id: number;
					type: string;
					publishDateTime: string;
					createdDateTime: string;
					entity: {
						id: number;
						rawText?: string;
						text?: string;
						postedAt?: string;
						mediaCount?: number;
						favoritesCount?: number;
						tipsAmount?: string;
						[key: string]: unknown;
					};
					[key: string]: unknown;
				}>;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"POST /api/v1/onlyfans/schedules/calendar": {
		body: {
			channelId: string;
			"filter[publishDate]": string;
			"filter[publishDateEnd]": string;
			"filter[timeZone]"?: string;
			limit?: number;
			offset?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<{
					id: number;
					type: string;
					publishDateTime: string;
					createdDateTime: string;
					entity: {
						id: number;
						rawText?: string;
						text?: string;
						postedAt?: string;
						mediaCount?: number;
						favoritesCount?: number;
						tipsAmount?: string;
						[key: string]: unknown;
					};
					[key: string]: unknown;
				}>;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"GET /api/v1/onlyfans/schedules/later/post": {
		query: {
			channelId: string;
			limit?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<unknown>;
				hasMore: boolean;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"POST /api/v1/onlyfans/schedules/later/post": {
		body: {
			channelId: string;
			limit?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<unknown>;
				hasMore: boolean;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"GET /api/v1/onlyfans/schedules/later/chat": {
		query: {
			channelId: string;
			limit?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<unknown>;
				hasMore: boolean;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"POST /api/v1/onlyfans/schedules/later/chat": {
		body: {
			channelId: string;
			limit?: number;
		};
		response: {
			success: boolean;
			data: {
				list: Array<unknown>;
				hasMore: boolean;
				syncInProcess: boolean;
				[key: string]: unknown;
			};
		};
	};
	"GET /api/v1/onlyfans/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: OnlyfansPostResponse;
	};
	"POST /api/v1/onlyfans/posts/get": {
		body: (OnlyfansBaseInput & {
			postId: string;
		});
		response: OnlyfansPostResponse;
	};
	"POST /api/v1/onlyfans/posts/update": {
		body: (OnlyfansBaseInput & {
			id: string;
			data: OnlyfansEditPostData;
		});
		response: OnlyfansPostUpdateResponse;
	};
	"POST /api/v1/onlyfans/posts/delete": {
		body: (OnlyfansBaseInput & {
			id: string;
		});
		response: OnlyfansPostDeleteResponse;
	};
	"POST /api/v1/onlyfans/media/get": {
		body: (OnlyfansBaseInput & {
			ids: Array<string>;
		});
		response: OnlyfansMediaGetResponse;
	};
	"POST /api/v1/onlyfans/vault": {
		body: Array<({
			offset?: number;
			limit?: number;
			query?: string;
		} & OnlyfansBaseInput)>;
		response: OnlyfansVaultResponse;
	};
	"GET /api/v1/onlyfans/vault/folders": {
		query: {
			channelId: string;
			offset?: number;
			limit?: number;
			field?: "recent" | "most-liked" | "highest-tips";
			sort?: "desc" | "asc";
			list?: string;
			type?: "photo" | "video" | "audio" | "gif";
		};
		response: OnlyfansVaultAlbumResponse;
	};
	"POST /api/v1/onlyfans/vault/folders": {
		body: ({
			offset?: number;
			limit?: number;
			field?: "recent" | "most-liked" | "highest-tips";
			sort?: "desc" | "asc";
			list?: string;
			type?: "photo" | "video" | "audio" | "gif";
			query?: string;
		} & OnlyfansBaseInput);
		response: OnlyfansVaultAlbumResponse;
	};
	"GET /api/v1/onlyfans/conversations": {
		query: {
			channelId: string;
			offset?: number;
			limit?: number;
			skip_users?: string;
			view?: string;
			list_id?: string;
			order?: "recent" | "old";
		};
		response: OnlyfansChatsResponse;
	};
	"POST /api/v1/onlyfans/conversations": {
		body: (OnlyfansBaseInput & {
			offset?: number;
			limit?: number;
			query?: string;
			skip_users?: string;
			view?: string;
			filter?: string;
			list_id?: string;
			order?: "recent" | "old";
		});
		response: OnlyfansChatsResponse;
	};
	"GET /api/v1/onlyfans/conversations/inbox": {
		query: {
			channelId: string;
		};
		response: OnlyfansUserInboxResponse;
	};
	"POST /api/v1/onlyfans/conversations/inbox": {
		body: OnlyfansGetUserInboxInput;
		response: OnlyfansUserInboxResponse;
	};
	"GET /api/v1/onlyfans/conversations/messages": {
		query: {
			channelId: string;
			chatUserId: string;
			limit?: number;
			order?: "desc" | "asc";
			id?: string;
			skip_users?: string;
		};
		response: OnlyfansChatMessagesResponse;
	};
	"POST /api/v1/onlyfans/conversations/messages": {
		body: (OnlyfansBaseInput & {
			chatUserId: string;
			limit?: number;
			order?: "desc" | "asc";
			id?: string;
			skip_users?: string;
		});
		response: OnlyfansChatMessagesResponse;
	};
	"GET /api/v1/onlyfans/conversations/users": {
		query: {
			channelId: string;
			limit?: number;
			offset?: number;
		};
		response: OnlyfansChatUsersResponse;
	};
	"POST /api/v1/onlyfans/conversations/users": {
		body: ({
			limit?: number;
			offset?: number;
			query?: string;
			"filter[total_spent]"?: number;
			"filter[tips]"?: number;
			"filter[duration]"?: number;
			"filter[inactive]"?: number;
			"filter[signed_up_before]"?: string | null;
			"filter[signed_up_after]"?: string | null;
			"filter[online]"?: "0" | "1";
			"filter[recommenders]"?: "0" | "1";
		} & OnlyfansBaseInput);
		response: OnlyfansChatUsersResponse;
	};
	"POST /api/v1/onlyfans/conversations/message/send": {
		body: (OnlyfansBaseInput & SendMessage);
		response: OnlyfansMessageSendResponse;
	};
	"GET /api/v1/onlyfans/conversations/message/stats": {
		query: {
			channelId: string;
			queueId: string;
		};
		response: OnlyfansMessageStatsResponse;
	};
	"POST /api/v1/onlyfans/conversations/message/stats": {
		body: (OnlyfansBaseInput & {
			queueId: string;
		});
		response: OnlyfansMessageStatsResponse;
	};
	"GET /api/v1/onlyfans/lists": {
		query: {
			channelId: string;
			offset?: number;
			limit?: number;
			skip_users?: string;
			view?: string;
		};
		response: OnlyfansListsResponse;
	};
	"POST /api/v1/onlyfans/lists": {
		body: ({
			offset?: number;
			limit?: number;
			query?: string;
			skip_users?: string;
			view?: string;
			filter?: string;
		} & OnlyfansBaseInput);
		response: OnlyfansListsResponse;
	};
	"POST /api/v1/onlyfans/lists/members": {
		body: ({
			channelId: string;
			listId: string;
			limit?: number;
			offset?: number;
		} | {
			channelId: string;
			ids: Array<string>;
		});
		response: OnlyfansListUsersResponse;
	};
	"POST /api/v1/onlyfans/lists/members/add": {
		body: (OnlyfansBaseInput & {
			userId: string;
			listId: string;
		});
		response: OnlyfansFanAddToListResponse;
	};
	"POST /api/v1/onlyfans/lists/members/remove": {
		body: (OnlyfansBaseInput & {
			userId: string;
			listId: string;
		});
		response: OnlyfansFanRemoveFromListResponse;
	};
	"POST /api/v1/onlyfans/fans/update": {
		body: (OnlyfansBaseInput & {
			id: string;
			displayName?: string;
			notice?: string;
		});
		response: OnlyfansFanUpdateResponse;
	};
	"GET /api/v1/onlyfans/fans/blocked": {
		query: {
			channelId: string;
			limit?: number;
			offset?: number;
		};
		response: OnlyfansFansBlockedResponse;
	};
	"POST /api/v1/onlyfans/fans/blocked": {
		body: (OnlyfansBaseInput & {
			limit?: number;
			offset?: number;
		});
		response: OnlyfansFansBlockedResponse;
	};
	"GET /api/v1/onlyfans/fans/restricted": {
		query: {
			channelId: string;
			limit?: number;
			offset?: number;
		};
		response: OnlyfansFansRestrictedResponse;
	};
	"POST /api/v1/onlyfans/fans/restricted": {
		body: (OnlyfansBaseInput & {
			limit?: number;
			offset?: number;
		});
		response: OnlyfansFansRestrictedResponse;
	};
	"POST /api/v1/onlyfans/fans/block": {
		body: (OnlyfansBaseInput & {
			limit?: number;
			offset?: number;
		});
		response: OnlyfansFansBlockResponse;
	};
	"POST /api/v1/onlyfans/fans/restrict": {
		body: (OnlyfansBaseInput & {
			limit?: number;
			offset?: number;
		});
		response: OnlyfansFansRestrictResponse;
	};
	"GET /api/v1/onlyfans/subscriptions": {
		query: {
			channelId: string;
			limit?: number;
			offset?: number;
			format?: "infinite";
			type?: "active" | "expired" | "all";
			more?: boolean;
		};
		response: OnlyfansSubscriptionsListResponse;
	};
	"POST /api/v1/onlyfans/subscriptions": {
		body: (OnlyfansBaseInput & {
			limit?: number;
			offset?: number;
			format?: "infinite";
			type?: "active" | "expired" | "all";
			more?: boolean;
			"filter[total_spent]"?: number;
			"filter[tips]"?: number;
			"filter[duration]"?: number;
			"filter[inactive]"?: number;
			"filter[signed_up_before]"?: string | null;
			"filter[signed_up_after]"?: string | null;
			"filter[online]"?: "0" | "1";
			"filter[recommenders]"?: "0" | "1";
		});
		response: OnlyfansSubscriptionsListResponse;
	};
	"GET /api/v1/twitter/account/me": {
		query: {
			channelId: string;
		};
		response: TwitterMeResponse;
	};
	"POST /api/v1/twitter/account/me": {
		body: TwitterBaseInput;
		response: TwitterMeResponse;
	};
	"GET /api/v1/twitter/profile": {
		query: {
			channelId: string;
			userId: string;
			isUsername?: boolean;
		};
		response: TwitterUserResponse;
	};
	"POST /api/v1/twitter/profile": {
		body: TwitterGetUserInput;
		response: TwitterUserResponse;
	};
	"GET /api/v1/twitter/conversations": {
		query: {
			channelId: string;
			paginationToken?: string;
		};
		response: TwitterConversationsResponse;
	};
	"POST /api/v1/twitter/conversations": {
		body: TwitterPaginationInput;
		response: TwitterConversationsResponse;
	};
	"GET /api/v1/twitter/conversations/messages": {
		query: {
			channelId: string;
			chatId: string;
			paginationToken?: string;
		};
		response: TwitterMessagesResponse;
	};
	"POST /api/v1/twitter/conversations/messages": {
		body: TwitterConversationMessagesInput;
		response: TwitterMessagesResponse;
	};
	"POST /api/v1/twitter/conversations/message/send": {
		body: TwitterSendMessageInput;
		response: TwitterSendMessageResponse;
	};
	"GET /api/v1/twitter/conversations/by-user": {
		query: {
			channelId: string;
			userId: string;
			paginationToken?: string;
		};
		response: TwitterConversationsByUserResponse;
	};
	"POST /api/v1/twitter/conversations/by-user": {
		body: TwitterConversationsByUserInput;
		response: TwitterConversationsByUserResponse;
	};
	"GET /api/v1/twitter/posts/item": {
		query: {
			channelId: string;
			tweetId: string;
		};
		response: TwitterPostResponse;
	};
	"POST /api/v1/twitter/posts/get": {
		body: TwitterGetPostsInput;
		response: TwitterPostResponse;
	};
	"GET /api/v1/twitter/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: TwitterPostListResponse;
	};
	"POST /api/v1/twitter/posts/list": {
		body: TwitterListPostsInput;
		response: TwitterPostListResponse;
	};
	"POST /api/v1/twitter/posts/delete": {
		body: TwitterDeletePostsInput;
		response: TwitterDeletePostsResponse;
	};
	"POST /api/v1/twitter/posts/comments/create": {
		body: TwitterCreateCommentInput;
		response: TwitterCreateCommentResponse;
	};
	"POST /api/v1/twitter/posts/comments/delete": {
		body: TwitterDeleteCommentInput;
		response: TwitterDeleteCommentResponse;
	};
	"POST /api/v1/twitter/posts/like": {
		body: TwitterTweetActionInput;
		response: TwitterLikeResponse;
	};
	"POST /api/v1/twitter/posts/unlike": {
		body: TwitterTweetActionInput;
		response: TwitterUnlikeResponse;
	};
	"POST /api/v1/twitter/posts/repost": {
		body: TwitterTweetActionInput;
		response: TwitterRepostResponse;
	};
	"POST /api/v1/twitter/posts/unrepost": {
		body: TwitterTweetActionInput;
		response: TwitterUnrepostResponse;
	};
	"POST /api/v1/tiktok/music/videos": {
		body: TiktokMusicVideosInput;
		response: TiktokMusicVideosResponse;
	};
	"POST /api/v1/tiktok/music/resolve-url": {
		body: TiktokMusicResolveUrlInput;
		response: TiktokMusicResolveUrlResponse;
	};
	"POST /api/v1/tiktok/music/details": {
		body: TiktokMusicDetailsInput;
		response: TiktokMusicDetailsResponse;
	};
	"POST /api/v1/tiktok/music/search": {
		body: TiktokMusicSearchInput;
		response: TiktokMusicSearchResponse;
	};
	"POST /api/v1/tiktok/music/trending": {
		body: TiktokMusicTrendingInput;
		response: TiktokMusicTrendingResponse;
	};
	"GET /api/v1/tiktok/account/me": {
		query: {
			channelId: string;
		};
		response: TiktokMeResponse;
	};
	"POST /api/v1/tiktok/account/me": {
		body: TiktokBaseInput;
		response: TiktokMeResponse;
	};
	"GET /api/v1/tiktok/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: TiktokPostListResponse;
	};
	"POST /api/v1/tiktok/posts/list": {
		body: TiktokListPostsInput;
		response: TiktokPostListResponse;
	};
	"POST /api/v1/tiktok/posts/list/all": {
		body: TiktokListAllPostsInput;
		response: TiktokAllPostsResponse;
	};
	"POST /api/v1/tiktok/posts/delete": {
		body: TiktokDeletePostsInput;
		response: TiktokDeletePostsResponse;
	};
	"POST /api/v1/tiktok/posts/comments/create": {
		body: TiktokCreateCommentInput;
		response: TiktokCreateCommentResponse;
	};
	"POST /api/v1/tiktok/posts/comments/delete": {
		body: TiktokDeleteCommentInput;
		response: TiktokDeleteCommentResponse;
	};
	"GET /api/v1/tiktok/posts/comments": {
		query: {
			channelId: string;
			videoId: string;
			maxComments?: number;
		};
		response: TiktokCommentsResponse;
	};
	"POST /api/v1/tiktok/posts/comments/list": {
		body: TiktokListCommentsInput;
		response: TiktokCommentsResponse;
	};
	"POST /api/v1/tiktok/hashtags/suggestions": {
		body: TiktokHashtagSuggestionsInput;
		response: TiktokHashtagSuggestionsResponse;
	};
	"GET /api/v1/tiktok/mentions/posts": {
		query: {
			channelId: string;
		};
		response: TiktokMentionedPostsResponse;
	};
	"POST /api/v1/tiktok/mentions/posts": {
		body: TiktokMentionsInput;
		response: TiktokMentionedPostsResponse;
	};
	"GET /api/v1/tiktok/mentions/post": {
		query: {
			channelId: string;
			item_id: string;
		};
		response: TiktokMentionedPostResponse;
	};
	"POST /api/v1/tiktok/mentions/post": {
		body: TiktokMentionedPostInput;
		response: TiktokMentionedPostResponse;
	};
	"GET /api/v1/tiktok/mentions/keywords": {
		query: {
			channelId: string;
		};
		response: TiktokMentionKeywordsResponse;
	};
	"POST /api/v1/tiktok/mentions/keywords": {
		body: TiktokMentionsInput;
		response: TiktokMentionKeywordsResponse;
	};
	"GET /api/v1/tiktok/mentions/hashtags/posts": {
		query: {
			channelId: string;
		};
		response: TiktokHashtagMentionedPostsResponse;
	};
	"POST /api/v1/tiktok/mentions/hashtags/posts": {
		body: TiktokMentionsInput;
		response: TiktokHashtagMentionedPostsResponse;
	};
	"GET /api/v1/tiktok/mentions/hashtags/valid": {
		query: {
			channelId: string;
			username: string;
		};
		response: TiktokValidHashtagsResponse;
	};
	"POST /api/v1/tiktok/mentions/hashtags/valid": {
		body: TiktokHashtagValidInput;
		response: TiktokValidHashtagsResponse;
	};
	"GET /api/v1/threads/account/me": {
		query: {
			channelId: string;
		};
		response: ThreadsMeResponse;
	};
	"POST /api/v1/threads/account/me": {
		body: ThreadsBaseInput;
		response: ThreadsMeResponse;
	};
	"GET /api/v1/threads/users/item": {
		query: {
			channelId: string;
			username: string;
		};
		response: ThreadsUserResponse;
	};
	"POST /api/v1/threads/users/get": {
		body: ThreadsGetUserInput;
		response: ThreadsUserResponse;
	};
	"POST /api/v1/threads/locations/search": {
		body: ThreadsLocationSearchInput;
		response: ThreadsLocationSearchResponse;
	};
	"GET /api/v1/threads/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: ThreadsPostsResponse;
	};
	"POST /api/v1/threads/posts/get": {
		body: ThreadsGetPostsInput;
		response: ThreadsPostsResponse;
	};
	"GET /api/v1/threads/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: ThreadsPostListResponse;
	};
	"POST /api/v1/threads/posts/list": {
		body: ThreadsListPostsInput;
		response: ThreadsPostListResponse;
	};
	"POST /api/v1/threads/posts/delete": {
		body: ThreadsDeletePostsInput;
		response: ThreadsDeletePostsResponse;
	};
	"POST /api/v1/threads/posts/create/poll": {
		body: ThreadsCreatePollInput;
		response: ThreadsCreatePollResponse;
	};
	"GET /api/v1/threads/posts/poll/item": {
		query: {
			channelId: string;
			threadId: string;
		};
		response: ThreadsPollResponse;
	};
	"POST /api/v1/threads/posts/poll/get": {
		body: ThreadsGetPollInput;
		response: ThreadsPollResponse;
	};
	"POST /api/v1/threads/posts/repost": {
		body: ThreadsRepostInput;
		response: ThreadsRepostResponse;
	};
	"POST /api/v1/threads/posts/unrepost": {
		body: ThreadsUnrepostInput;
		response: ThreadsUnrepostResponse;
	};
	"GET /api/v1/threads/posts/reposts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: ThreadsRepostListResponse;
	};
	"POST /api/v1/threads/posts/reposts/list": {
		body: ThreadsListRepostsInput;
		response: ThreadsRepostListResponse;
	};
	"POST /api/v1/threads/posts/quote": {
		body: ThreadsQuoteInput;
		response: ThreadsQuoteResponse;
	};
	"GET /api/v1/threads/posts/quotes": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: ThreadsQuoteListResponse;
	};
	"POST /api/v1/threads/posts/quotes/list": {
		body: ThreadsListQuotesInput;
		response: ThreadsQuoteListResponse;
	};
	"POST /api/v1/threads/posts/create/quote": {
		body: ThreadsQuoteInput;
		response: ThreadsCreateQuoteResponse;
	};
	"POST /api/v1/threads/posts/comments/create": {
		body: ThreadsCreateCommentInput;
		response: ThreadsCreateCommentResponse;
	};
	"POST /api/v1/threads/posts/comments/hide": {
		body: ThreadsHideCommentInput;
		response: ThreadsHideCommentResponse;
	};
	"POST /api/v1/threads/search": {
		body: ThreadsSearchInput;
		response: ThreadsSearchResponse;
	};
	"GET /api/v1/youtube/account/me": {
		query: {
			channelId: string;
		};
		response: YoutubeMeResponse;
	};
	"POST /api/v1/youtube/account/me": {
		body: YoutubeBaseInput;
		response: YoutubeMeResponse;
	};
	"GET /api/v1/youtube/posts/item": {
		query: {
			channelId: string;
			externalPostId: string;
		};
		response: YoutubePostResponse;
	};
	"POST /api/v1/youtube/posts/get": {
		body: YoutubeGetPostInput;
		response: YoutubePostResponse;
	};
	"GET /api/v1/youtube/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: YoutubePostListResponse;
	};
	"POST /api/v1/youtube/posts/list": {
		body: YoutubeListPostsInput;
		response: YoutubePostListResponse;
	};
	"POST /api/v1/youtube/posts/delete": {
		body: YoutubeDeletePostsInput;
		response: YoutubeDeletePostsResponse;
	};
	"POST /api/v1/youtube/posts/comments/create": {
		body: YoutubeCreateCommentInput;
		response: YoutubeCreateCommentResponse;
	};
	"POST /api/v1/youtube/posts/comments/delete": {
		body: YoutubeDeleteCommentInput;
		response: YoutubeDeleteCommentResponse;
	};
	"GET /api/v1/youtube/posts/comments": {
		query: {
			channelId: string;
			videoId: string;
			pageToken?: string;
			maxResults?: number;
			order?: "time" | "relevance";
			textFormat?: "html" | "plainText";
		};
		response: YoutubeCommentsResponse;
	};
	"POST /api/v1/youtube/posts/comments/get": {
		body: YoutubeGetCommentsInput;
		response: YoutubeCommentsResponse;
	};
	"POST /api/v1/youtube/media/upload": {
		body: YoutubeUploadMediaInput;
		response: YoutubeUploadMediaResponse;
	};
	"GET /api/v1/pinterest/account/me": {
		query: {
			channelId: string;
		};
		response: PinterestUserGetMeResponse;
	};
	"POST /api/v1/pinterest/account/me": {
		body: PinterestBaseInput;
		response: PinterestUserGetMeResponse;
	};
	"GET /api/v1/pinterest/boards": {
		query: {
			channelId: string;
			ad_account_id?: string;
			bookmark?: string;
			page_size?: number;
		};
		response: PinterestUserGetBoardsResponse;
	};
	"POST /api/v1/pinterest/boards/list": {
		body: PinterestListBoardsInput;
		response: PinterestUserGetBoardsResponse;
	};
	"GET /api/v1/pinterest/boards/item": {
		query: {
			channelId: string;
			board_id: string;
		};
		response: PinterestUserGetBoardResponse;
	};
	"POST /api/v1/pinterest/boards/get": {
		body: PinterestBoardLookupInput;
		response: PinterestUserGetBoardResponse;
	};
	"POST /api/v1/pinterest/boards/create": {
		body: PinterestCreateBoardInput;
		response: PinterestUserCreateBoardResponse;
	};
	"GET /api/v1/pinterest/boards/sections": {
		query: {
			channelId: string;
			board_id: string;
			ad_account_id?: string;
			bookmark?: string;
			page_size?: number;
		};
		response: PinterestUserGetBoardSectionsResponse;
	};
	"POST /api/v1/pinterest/boards/sections": {
		body: PinterestListBoardSectionsInput;
		response: PinterestUserGetBoardSectionsResponse;
	};
	"POST /api/v1/pinterest/boards/update": {
		body: PinterestUpdateBoardInput;
		response: PinterestUserBoardUpdateResponse;
	};
	"POST /api/v1/pinterest/boards/delete": {
		body: PinterestDeleteBoardInput;
		response: PinterestUserBoardDeleteResponse;
	};
	"GET /api/v1/pinterest/boards/pins": {
		query: {
			channelId: string;
			board_id: string;
			pin_filter?: "exclude_native" | "exclude_repins" | "has_been_promoted";
			ad_account_id?: string;
			bookmark?: string;
			page_size?: number;
		};
		response: PinterestUserBoardPinsResponse;
	};
	"POST /api/v1/pinterest/boards/pins": {
		body: PinterestListBoardPinsInput;
		response: PinterestUserBoardPinsResponse;
	};
	"POST /api/v1/pinterest/boards/sections/create": {
		body: PinterestCreateBoardSectionInput;
		response: PinterestUserBoardSectionCreateResponse;
	};
	"POST /api/v1/pinterest/boards/sections/update": {
		body: PinterestUpdateBoardSectionInput;
		response: PinterestUserBoardSectionUpdateResponse;
	};
	"POST /api/v1/pinterest/boards/sections/delete": {
		body: PinterestDeleteBoardSectionInput;
		response: PinterestUserBoardSectionDeleteResponse;
	};
	"GET /api/v1/pinterest/boards/sections/pins": {
		query: {
			channelId: string;
			board_id: string;
			section_id: string;
			ad_account_id?: string;
			bookmark?: string;
			page_size?: number;
		};
		response: PinterestUserBoardSectionPinsResponse;
	};
	"POST /api/v1/pinterest/boards/sections/pins": {
		body: PinterestListBoardSectionPinsInput;
		response: PinterestUserBoardSectionPinsResponse;
	};
	"GET /api/v1/pinterest/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: PinterestPostListResponse;
	};
	"POST /api/v1/pinterest/posts/list": {
		body: PinterestListPostsInput;
		response: PinterestPostListResponse;
	};
	"GET /api/v1/pinterest/posts/item": {
		query: {
			channelId: string;
			pinId: string;
			adAccountId?: string;
		};
		response: PinterestPostGetResponse;
	};
	"POST /api/v1/pinterest/posts/get": {
		body: PinterestPinLookupInput;
		response: PinterestPostGetResponse;
	};
	"POST /api/v1/pinterest/posts/delete": {
		body: PinterestDeletePinInput;
		response: PinterestPostDeleteResponse;
	};
	"POST /api/v1/pinterest/posts/update": {
		body: PinterestPinMutationInput;
		response: PinterestPostUpdateResponse;
	};
	"POST /api/v1/pinterest/posts/save": {
		body: PinterestPinMutationInput;
		response: PinterestPostSaveResponse;
	};
	"POST /api/v1/pinterest/analytics/pins": {
		body: PinterestMultiplePinAnalyticsInput;
		response: PinterestPostAnalyticsMultipleResponse;
	};
	"GET /api/v1/pinterest/media": {
		query: {
			channelId: string;
			ad_account_id?: string;
			bookmark?: string;
			page_size?: number;
		};
		response: PinterestMediaListResponse;
	};
	"POST /api/v1/pinterest/media/list": {
		body: PinterestListMediaInput;
		response: PinterestMediaListResponse;
	};
	"POST /api/v1/pinterest/media/register": {
		body: PinterestMediaRegisterInput;
		response: PinterestMediaRegisterResponse;
	};
	"POST /api/v1/pinterest/media/get": {
		body: PinterestMediaLookupInput;
		response: PinterestMediaGetResponse;
	};
	"GET /api/v1/pinterest/posts/pins": {
		query: {
			channelId: string;
			pin_filter?: "exclude_native" | "exclude_repins" | "has_been_promoted";
			pin_metrics?: boolean;
			include_protected_pins?: boolean;
			pin_type?: "PRIVATE";
			ad_account_id?: string;
			bookmark?: string;
			page_size?: number;
		};
		response: PinterestUserGetPinsResponse;
	};
	"POST /api/v1/pinterest/posts/pins": {
		body: PinterestGetUserPinsInput;
		response: PinterestUserGetPinsResponse;
	};
	"GET /api/v1/reddit/account/me": {
		query: {
			channelId: string;
		};
		response: RedditUserGetMeResponse;
	};
	"POST /api/v1/reddit/account/me": {
		body: RedditBaseInput;
		response: RedditUserGetMeResponse;
	};
	"GET /api/v1/reddit/users/profile": {
		query: {
			channelId: string;
			username: string;
		};
		response: RedditUserGetResponse;
	};
	"POST /api/v1/reddit/users/profile": {
		body: RedditGetUserInput;
		response: RedditUserGetResponse;
	};
	"POST /api/v1/reddit/subreddits/search-by-name": {
		body: RedditSubredditSearchByNameInput;
		response: RedditUserSubredditsSearchByNameResponse;
	};
	"POST /api/v1/reddit/subreddits/search": {
		body: RedditSubredditSearchInput;
		response: RedditUserSubredditsSearchResponse;
	};
	"GET /api/v1/reddit/subreddits/flairs": {
		query: {
			channelId?: string;
			subreddit: string;
		};
		response: RedditUserSubredditFlairTemplatesResponse;
	};
	"POST /api/v1/reddit/subreddits/flairs": {
		body: RedditSubredditFlairTemplatesInput;
		response: RedditUserSubredditFlairTemplatesResponse;
	};
	"GET /api/v1/reddit/subreddits/wiki": {
		query: {
			channelId?: string;
			subreddit: string;
		};
		response: RedditUserSubredditWikiPagesResponse;
	};
	"POST /api/v1/reddit/subreddits/wiki": {
		body: RedditSubredditWikiPagesInput;
		response: RedditUserSubredditWikiPagesResponse;
	};
	"GET /api/v1/reddit/subreddits/wiki/page": {
		query: {
			channelId?: string;
			subreddit: string;
			pageName: string;
		};
		response: RedditUserSubredditWikiPageResponse;
	};
	"POST /api/v1/reddit/subreddits/wiki/page": {
		body: RedditSubredditWikiPageInput;
		response: RedditUserSubredditWikiPageResponse;
	};
	"GET /api/v1/reddit/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: RedditPostGetResponse;
	};
	"POST /api/v1/reddit/posts/get": {
		body: RedditGetPostInput;
		response: RedditPostGetResponse;
	};
	"GET /api/v1/reddit/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: RedditPostListResponse;
	};
	"POST /api/v1/reddit/posts/list": {
		body: RedditListPostsInput;
		response: RedditPostListResponse;
	};
	"POST /api/v1/reddit/posts/delete": {
		body: RedditDeletePostsInput;
		response: RedditPostDeleteResponse;
	};
	"POST /api/v1/reddit/posts/sticky": {
		body: RedditStickyInput;
		response: RedditPostStickyResponse;
	};
	"POST /api/v1/reddit/posts/update": {
		body: RedditUpdatePostInput;
		response: RedditPostUpdateResponse;
	};
	"POST /api/v1/reddit/posts/vote": {
		body: RedditVoteInput;
		response: RedditPostVoteResponse;
	};
	"POST /api/v1/reddit/posts/comments/create": {
		body: RedditCreateCommentInput;
		response: RedditPostCommentCreateResponse;
	};
	"POST /api/v1/reddit/posts/comments/delete": {
		body: RedditDeleteCommentInput;
		response: RedditPostCommentDeleteResponse;
	};
	"POST /api/v1/reddit/posts/comments/update": {
		body: RedditUpdateCommentInput;
		response: RedditPostCommentUpdateResponse;
	};
	"POST /api/v1/reddit/posts/comments/vote": {
		body: RedditCommentVoteInput;
		response: RedditPostCommentVoteResponse;
	};
	"POST /api/v1/reddit/posts/comments/reply": {
		body: RedditCommentReplyInput;
		response: RedditPostCommentReplyResponse;
	};
	"POST /api/v1/reddit/info": {
		body?: RedditGetUserInfoInput;
		response: RedditUserInfoResponse;
	};
	"POST /api/v1/profile/overview": {
		body: ProfileOverviewInput;
		response: ProfileOverviewResponse;
	};
	"GET /api/v1/redgifs/account/me": {
		query: {
			channelId: string;
		};
		response: RedgifsMeResponse;
	};
	"POST /api/v1/redgifs/account/me": {
		body: RedgifsBaseInput;
		response: RedgifsMeResponse;
	};
	"GET /api/v1/redgifs/tags": {
		query: {
			channelId: string;
		};
		response: RedgifsTagsResponse;
	};
	"POST /api/v1/redgifs/tags": {
		body: RedgifsBaseInput;
		response: RedgifsTagsResponse;
	};
	"GET /api/v1/redgifs/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: RedgifsPostResponse;
	};
	"POST /api/v1/redgifs/posts/get": {
		body: RedgifsGetPostInput;
		response: RedgifsPostResponse;
	};
	"GET /api/v1/redgifs/posts": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
			type?: "g" | "i";
			order?: "new" | "old" | "recent" | "best" | "trending" | "oldest";
		};
		response: RedgifsPostListResponse;
	};
	"POST /api/v1/redgifs/posts/list": {
		body: RedgifsListPostsInput;
		response: RedgifsPostListResponse;
	};
	"POST /api/v1/redgifs/posts/aliases/create": {
		body: RedgifsGifIdInput;
		response: RedgifsCreateAliasResponse;
	};
	"GET /api/v1/redgifs/posts/aliases": {
		query: {
			channelId: string;
			gifId: string;
		};
		response: RedgifsAliasListResponse;
	};
	"POST /api/v1/redgifs/posts/aliases/list": {
		body: RedgifsGifIdInput;
		response: RedgifsAliasListResponse;
	};
	"GET /api/v1/redgifs/posts/aliases/item": {
		query: {
			channelId: string;
			aliasId: string;
		};
		response: RedgifsAliasResponse;
	};
	"POST /api/v1/redgifs/posts/aliases/get": {
		body: RedgifsAliasIdInput;
		response: RedgifsAliasResponse;
	};
	"POST /api/v1/redgifs/posts/aliases/delete": {
		body: RedgifsAliasIdInput;
		response: RedgifsDeleteAliasResponse;
	};
	"POST /api/v1/redgifs/posts/hide": {
		body: RedgifsHideGifInput;
		response: RedgifsHideGifResponse;
	};
	"POST /api/v1/redgifs/posts/update": {
		body: RedgifsPatchGifInput;
		response: RedgifsUpdateGifResponse;
	};
	"POST /api/v1/redgifs/posts/delete": {
		body: RedgifsGifIdInput;
		response: RedgifsDeleteGifResponse;
	};
	"GET /api/v1/redgifs/analytics": {
		query: {
			channelId: string;
		};
		response: RedgifsAnalyticsResponse;
	};
	"POST /api/v1/redgifs/analytics": {
		body: RedgifsBaseInput;
		response: RedgifsAnalyticsResponse;
	};
	"GET /api/v1/snapchat/account/me": {
		query: {
			channelId: string;
		};
		response: SnapchatMeResponse;
	};
	"POST /api/v1/snapchat/account/me": {
		body: SnapchatGetMeInput;
		response: SnapchatMeResponse;
	};
	"GET /api/v1/snapchat/users/item": {
		query: {
			channelId: string;
			profileId?: string;
		};
		response: SnapchatUserResponse;
	};
	"POST /api/v1/snapchat/users/get": {
		body: SnapchatGetUserInput;
		response: SnapchatUserResponse;
	};
	"GET /api/v1/snapchat/organizations/profiles": {
		query: {
			channelId: string;
			organizationId?: string;
			limit?: number;
			cursor?: string;
		};
		response: SnapchatOrganizationProfilesResponse;
	};
	"POST /api/v1/snapchat/organizations/profiles": {
		body: SnapchatGetOrganizationProfilesInput;
		response: SnapchatOrganizationProfilesResponse;
	};
	"GET /api/v1/snapchat/users/discover": {
		query: {
			channelId: string;
		};
		response: SnapchatDiscoverUsersResponse;
	};
	"POST /api/v1/snapchat/users/discover": {
		body: SnapchatDiscoverUsersInput;
		response: SnapchatDiscoverUsersResponse;
	};
	"POST /api/v1/snapchat/search": {
		body: SnapchatSearchUsersInput;
		response: SnapchatSearchUsersResponse;
	};
	"GET /api/v1/snapchat/posts/item": {
		query: {
			channelId: string;
			postId: string;
		};
		response: SnapchatPostResponse;
	};
	"POST /api/v1/snapchat/posts/get": {
		body: SnapchatGetPostInput;
		response: SnapchatPostResponse;
	};
	"GET /api/v1/snapchat/posts/overview": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: SnapchatPostOverviewResponse;
	};
	"POST /api/v1/snapchat/posts/overview": {
		body: SnapchatGetPostOverviewInput;
		response: SnapchatPostOverviewResponse;
	};
	"GET /api/v1/snapchat/posts/stories": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: SnapchatStoriesResponse;
	};
	"POST /api/v1/snapchat/posts/stories": {
		body: SnapchatListStoriesInput;
		response: SnapchatStoriesResponse;
	};
	"GET /api/v1/snapchat/posts/stories/snaps": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
			storyId: string;
		};
		response: SnapchatStorySnapsResponse;
	};
	"POST /api/v1/snapchat/posts/stories/snaps": {
		body: SnapchatListStorySnapsInput;
		response: SnapchatStorySnapsResponse;
	};
	"GET /api/v1/snapchat/posts/stories/saved": {
		query: {
			channelId: string;
			visibility?: "ALL" | "VISIBLE_ON_PROFILE";
			limit?: number;
			cursor?: string;
		};
		response: SnapchatSavedStoriesResponse;
	};
	"POST /api/v1/snapchat/posts/stories/saved": {
		body: SnapchatListSavedStoriesInput;
		response: SnapchatSavedStoriesResponse;
	};
	"GET /api/v1/snapchat/posts/stories/saved/snaps": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
			savedStoryId: string;
		};
		response: SnapchatSavedStorySnapsResponse;
	};
	"POST /api/v1/snapchat/posts/stories/saved/snaps": {
		body: SnapchatListSavedStorySnapsInput;
		response: SnapchatSavedStorySnapsResponse;
	};
	"GET /api/v1/snapchat/posts/spotlight": {
		query: {
			channelId: string;
			limit?: number;
			cursor?: string;
		};
		response: SnapchatSpotlightListResponse;
	};
	"POST /api/v1/snapchat/posts/spotlight/list": {
		body: SnapchatListSpotlightPostsInput;
		response: SnapchatSpotlightListResponse;
	};
	"GET /api/v1/snapchat/posts/spotlight/item": {
		query: {
			channelId: string;
			spotlightId: string;
		};
		response: SnapchatSpotlightPostResponse;
	};
	"POST /api/v1/snapchat/posts/spotlight/get": {
		body: SnapchatGetSpotlightPostInput;
		response: SnapchatSpotlightPostResponse;
	};
	"GET /api/v1/snapchat/analytics/stats": {
		query: {
			channelId: string;
			type: "profile" | "story" | "saved_story" | "spotlight";
			id?: string;
			limit?: number;
			cursor?: string;
		};
		response: SnapchatAnalyticsStatsResponse;
	};
	"POST /api/v1/snapchat/analytics/stats": {
		body: SnapchatGetAnalyticsStatsInput;
		response: SnapchatAnalyticsStatsResponse;
	};
	"GET /api/v1/google-business/account/me": {
		query: {
			channelId: string;
		};
		response: GoogleBusinessMeResponse;
	};
	"POST /api/v1/google-business/account/me": {
		body: GoogleBusinessBaseInput;
		response: GoogleBusinessMeResponse;
	};
	"GET /api/v1/google-business/locations": {
		query: {
			channelId: string;
			accountName?: string;
			pageSize?: number;
			pageToken?: string;
		};
		response: GoogleBusinessLocationsResponse;
	};
	"POST /api/v1/google-business/locations": {
		body: GoogleBusinessListLocationsInput;
		response: GoogleBusinessLocationsResponse;
	};
	"POST /api/v1/google-business/notifications/subscribe": {
		body: GoogleBusinessSubscribeNotificationsInput;
		response: GoogleBusinessSubscribeNotificationsResponse;
	};
	"GET /api/v1/google-business/analytics/location": {
		query: {
			channelId: string;
			locationResourceName: string;
			startDate: string;
			endDate: string;
		};
		response: GoogleBusinessLocationAnalyticsResponse;
	};
	"POST /api/v1/google-business/analytics/location": {
		body: GoogleBusinessGetLocationAnalyticsInput;
		response: GoogleBusinessLocationAnalyticsResponse;
	};
	"POST /api/v1/google-business/analytics/multi": {
		body: GoogleBusinessGetMultiLocationAnalyticsInput;
		response: GoogleBusinessMultiLocationAnalyticsResponse;
	};
	"GET /api/v1/google-business/media": {
		query: {
			channelId: string;
			locationName: string;
			pageSize?: number;
			pageToken?: string;
		};
		response: GoogleBusinessMediaResponse;
	};
	"POST /api/v1/google-business/media/list": {
		body: GoogleBusinessListMediaInput;
		response: GoogleBusinessMediaResponse;
	};
	"GET /api/v1/google-business/posts/item": {
		query: {
			channelId: string;
			postId: string;
			locationId: string;
		};
		response: GoogleBusinessPostResponse;
	};
	"POST /api/v1/google-business/posts/get": {
		body: GoogleBusinessGetPostInput;
		response: GoogleBusinessPostResponse;
	};
	"POST /api/v1/google-business/posts/delete": {
		body: GoogleBusinessDeletePostsInput;
		response: GoogleBusinessDeletePostsResponse;
	};
	"POST /api/v1/google-business/posts/comments/create": {
		body: GoogleBusinessCreateCommentInput;
		response: GoogleBusinessCreateCommentResponse;
	};
	"POST /api/v1/google-business/posts/comments/delete": {
		body: GoogleBusinessDeleteCommentInput;
		response: GoogleBusinessDeleteCommentResponse;
	};
	"GET /api/v1/google-business/posts/comments": {
		query: {
			channelId: string;
			locationName?: string;
			pageSize?: number;
			pageToken?: string;
		};
		response: GoogleBusinessCommentsResponse;
	};
	"POST /api/v1/google-business/posts/comments/list": {
		body: GoogleBusinessListCommentsInput;
		response: GoogleBusinessCommentsResponse;
	};
	"GET /api/v1/clipper/capabilities": {
		response: {
			success: true;
			data: ClipperCapabilitiesResult;
		};
	};
	"GET /api/v1/clipper/sources": {
		query?: {
			cursor?: string;
			limit?: number;
			search?: string;
			kind?: "video" | "audio";
			operationId?: string;
		};
		response: {
			success: true;
			data: ClipperListSourcesResult;
		};
	};
	"GET /api/v1/clipper/projects": {
		query?: {
			cursor?: string;
			limit?: number;
			search?: string;
			mediaId?: string;
			status?: "active" | "queued" | "processing" | "ready" | "failed" | "skipped" | "canceled" | "rendering";
		};
		response: {
			success: true;
			data: ClipperListProjectsResult;
		};
	};
	"POST /api/v1/clipper/projects": {
		idempotencyKey: string;
		body: {
			estimateId: string;
			approvalId: string;
			maxCredits: number;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"GET /api/v1/clipper/projects/{projectId}": {
		params: {
			projectId: string;
		};
		response: {
			success: true;
			data: ClipperGetProjectResult;
		};
	};
	"DELETE /api/v1/clipper/projects/{projectId}": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			jobVersion: number;
			preview: string;
			confirm: "DELETE";
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/excerpts": {
		params: {
			projectId: string;
		};
		body?: {
			cutId?: string;
			search?: string;
			fromSecond?: number;
			toSecond?: number;
			cursor?: string;
			limit?: number;
		};
		response: {
			success: true;
			data: ClipperReadExcerptResult;
		};
	};
	"GET /api/v1/clipper/presets": {
		query?: {
			cursor?: string;
			limit?: number;
		};
		response: {
			success: true;
			data: ClipperListPresetsResult;
		};
	};
	"GET /api/v1/clipper/operations/{operationId}": {
		params: {
			operationId: string;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/operations/lookup": {
		body: {
			action: "create_clipper_story" | "import_clipper_source" | "cancel_clipper_import" | "edit_clipper_project" | "apply_clipper_variants" | "create_clipper_drafts" | "render_clipper_cut" | "cancel_clipper_job" | "delete_clipper_project" | "start_clipper" | "suggest_clipper_cuts" | "reframe_clipper_cut" | "translate_clipper_captions" | "search_clipper_video" | "update_clipper_translation" | "retry_clipper_job";
			requestKey: string;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/edits": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			changes?: Array<{
				cutId: string;
				patch: {
					status?: "suggested" | "kept" | "rejected";
					rejectionReason?: "duplicate" | "wrong-topic" | "missing-setup" | "bad-crop" | "unusable-audio";
					start?: number;
					end?: number;
					aspect?: "9:16" | "16:9" | "1:1" | "4:5";
					layout?: "fit" | "fill" | "split" | "auto";
					captions?: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
					backdrop?: "blur" | "black";
					compactExport?: boolean;
					preset?: ({
						id: string;
						version: number;
					} | null);
					title?: string;
					hook?: string;
					captionX?: number;
					captionY?: number;
					captionScale?: number;
					captionPosition?: "top" | "center" | "bottom";
					captionMotion?: "none" | "pop" | "rise" | "reveal";
					color?: string;
					x?: number;
					y?: number;
					panels?: Array<{
						x: number;
						y: number;
						zoom: number;
					}>;
					focus?: Array<{
						x: number;
						y: number;
						speaker: number;
					}>;
					focusZoom?: number;
					framingLocks?: Array<({
						start: number;
						end: number;
						layout: "fit";
					} | {
						start: number;
						end: number;
						layout: "auto";
					} | {
						start: number;
						end: number;
						layout: "fill";
						crop: {
							x: number;
							y: number;
							zoom: number;
						};
					} | {
						start: number;
						end: number;
						layout: "split";
						panels: [{
							x: number;
							y: number;
							zoom: number;
						}, {
							x: number;
							y: number;
							zoom: number;
						}];
					})>;
					overlays?: Array<{
						id: string;
						mediaId: string;
						x: number;
						y: number;
						width: number;
						opacity: number;
						rotation: number;
						start?: number;
						end?: number;
					}>;
					edits?: Array<{
						kind: "skip" | "mute";
						start: number;
						end: number;
					}>;
					profanity?: "off" | "mute" | "beep";
					cleanup?: {
						fillers: Array<string>;
						retakes: boolean;
						silence: boolean;
						censor: Array<string>;
					};
					protectedTerms?: Array<string>;
				};
				includeQuestion?: boolean;
			}>;
			manualRanges?: Array<{
				start: number;
				end: number;
				title?: string;
			}>;
			splits?: Array<{
				cutId: string;
				at: number;
			}>;
			corrections?: Array<{
				index: number;
				text: string;
			}>;
			renameSpeaker?: {
				from: number;
				to: string;
			};
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/renders": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			cutId: string;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/cancel": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			jobVersion: number;
			operationId: string;
			confirm: "CANCEL";
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/deletion-preview": {
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			jobVersion: number;
		};
		response: {
			success: true;
			data: ClipperPreviewDeletionResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/exports": {
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			format: "txt" | "srt" | "vtt" | "json";
			cutId?: string;
			translation?: "en" | "es" | "fr" | "de" | "pt" | "it" | "nl" | "pl" | "ru" | "uk" | "sv" | "tr" | "ar" | "he" | "hi" | "ja" | "ko" | "zh" | "vi" | "id";
		};
		response: {
			success: true;
			data: ClipperExportTranscriptResult;
		};
	};
	"GET /api/v1/clipper/exports/{exportId}": {
		params: {
			exportId: string;
		};
		query?: {
			cursor?: string;
		};
		response: {
			success: true;
			data: ClipperReadExportResult;
		};
	};
	"POST /api/v1/clipper/estimates": {
		idempotencyKey: string;
		body: ({
			action: "start";
			mediaId: string;
			requestApproval?: boolean;
			options?: {
				preset?: {
					id: string;
					version: number;
				};
				backdrop?: "blur" | "black";
				captionMotion?: "none" | "pop" | "rise" | "reveal";
				profanity?: "off" | "mute" | "beep";
				mode?: "clips" | "transcript" | "both";
				minSeconds?: number;
				maxSeconds?: number;
				count?: number;
				prompt?: string;
				speaker?: string;
				fromSecond?: number;
				toSecond?: number;
				include?: Array<string>;
				exclude?: Array<string>;
				language?: string;
				aspect?: "9:16" | "16:9" | "1:1" | "4:5";
				layout?: "fit" | "fill" | "split" | "auto";
				captions?: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
			};
			audio?: {
				title?: string;
				show?: string;
				coverMediaId?: string;
				embeddedCover?: true;
			};
			live?: {
				kind: "screen" | "camera" | "microphone";
				before: number;
				after: number;
				markers: Array<{
					at: number;
					label?: string;
				}>;
			};
		} | {
			action: "suggest";
			projectId: string;
			revision: number;
			jobVersion: number;
			requestApproval?: boolean;
			options?: {
				preset?: {
					id: string;
					version: number;
				};
				backdrop?: "blur" | "black";
				captionMotion?: "none" | "pop" | "rise" | "reveal";
				profanity?: "off" | "mute" | "beep";
				mode?: "clips" | "transcript" | "both";
				minSeconds?: number;
				maxSeconds?: number;
				count?: number;
				prompt?: string;
				speaker?: string;
				fromSecond?: number;
				toSecond?: number;
				include?: Array<string>;
				exclude?: Array<string>;
				language?: string;
				aspect?: "9:16" | "16:9" | "1:1" | "4:5";
				layout?: "fit" | "fill" | "split" | "auto";
				captions?: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
			};
		} | {
			action: "reframe";
			projectId: string;
			revision: number;
			jobVersion: number;
			cutId: string;
			requestApproval?: boolean;
		} | {
			action: "retry";
			projectId: string;
			revision: number;
			jobVersion: number;
			operationId: string;
			requestApproval?: boolean;
		} | {
			action: "translate";
			projectId: string;
			revision: number;
			jobVersion: number;
			task: {
				kind: "translate";
				cutId: string;
				language: "en" | "es" | "fr" | "de" | "pt" | "it" | "nl" | "pl" | "ru" | "uk" | "sv" | "tr" | "ar" | "he" | "hi" | "ja" | "ko" | "zh" | "vi" | "id";
				glossary: Array<{
					source: string;
					target: string;
				}>;
			};
			requestApproval?: boolean;
		} | {
			action: "visual";
			projectId: string;
			revision: number;
			jobVersion: number;
			task: {
				kind: "visual";
				query: string;
				fromSecond: number;
				toSecond: number;
				clipSeconds: number;
			};
			requestApproval?: boolean;
		});
		response: {
			success: true;
			data: ClipperEstimateResult;
		};
	};
	"GET /api/v1/clipper/estimates/{estimateId}": {
		params: {
			estimateId: string;
		};
		response: {
			success: true;
			data: ClipperEstimateResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/suggestions": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			estimateId: string;
			approvalId: string;
			maxCredits: number;
			revision: number;
			jobVersion: number;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/reframes": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			estimateId: string;
			approvalId: string;
			maxCredits: number;
			revision: number;
			jobVersion: number;
			cutId: string;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/translations": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			estimateId: string;
			approvalId: string;
			maxCredits: number;
			revision: number;
			jobVersion: number;
			cutId: string;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/visual-search": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			estimateId: string;
			approvalId: string;
			maxCredits: number;
			revision: number;
			jobVersion: number;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/retry": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			estimateId: string;
			approvalId: string;
			maxCredits: number;
			revision: number;
			jobVersion: number;
			operationId: string;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/variants": {
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			cutIds: Array<string>;
			aspects: Array<"9:16" | "16:9" | "1:1" | "4:5">;
			compactAspects?: Array<"9:16" | "16:9" | "1:1" | "4:5">;
		};
		response: {
			success: true;
			data: ClipperPrepareVariantsResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/variants/apply": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			cutIds: Array<string>;
			aspects: Array<"9:16" | "16:9" | "1:1" | "4:5">;
			jobVersion: number;
			fingerprint: string;
			confirm: "SAVE_VERSIONS";
			compactAspects?: Array<"9:16" | "16:9" | "1:1" | "4:5">;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"GET /api/v1/clipper/projects/{projectId}/draft-channels": {
		params: {
			projectId: string;
		};
		query: {
			revision: number;
			cursor?: string;
		};
		response: {
			success: true;
			data: ClipperListDraftChannelsResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/drafts/preview": {
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			items: Array<{
				cutId: string;
				channelId: string;
				copy?: string;
			}>;
		};
		response: {
			success: true;
			data: ClipperPrepareDraftsResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/drafts": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			jobVersion: number;
			items: Array<{
				cutId: string;
				channelId: string;
				copy: string;
			}>;
			fingerprint: string;
			confirm: "CREATE_DRAFTS";
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"GET /api/v1/clipper/projects/{projectId}/performance": {
		params: {
			projectId: string;
		};
		query?: {
			channelId?: string;
			ageDays?: 1 | 7 | 28;
			metricId?: "views" | "likes" | "comments" | "shares" | "watchTime";
			page?: number;
		};
		response: {
			success: true;
			data: ClipperGetPerformanceResult;
		};
	};
	"POST /api/v1/clipper/search": {
		body: {
			phrase: string;
			inboxItemId?: string;
			conversationId?: string;
		};
		response: {
			success: true;
			data: ClipperSearchMomentsResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/translations/read": {
		params: {
			projectId: string;
		};
		body: {
			revision: number;
			cutId: string;
			firstLine?: number;
		};
		response: {
			success: true;
			data: ClipperGetTranslationResult;
		};
	};
	"POST /api/v1/clipper/projects/{projectId}/translations/review": {
		idempotencyKey: string;
		params: {
			projectId: string;
		};
		body: ({
			revision: number;
			cutId: string;
			jobVersion: number;
			fingerprint: string;
			mode: "revise";
			confirm: "SAVE_DRAFT";
			changes: Array<{
				line: number;
				text: string;
			}>;
		} | {
			revision: number;
			cutId: string;
			jobVersion: number;
			fingerprint: string;
			mode: "enable";
			confirm: "USE_APPROVED_TRACK";
		} | {
			revision: number;
			cutId: string;
			jobVersion: number;
			fingerprint: string;
			mode: "disable";
			confirm: "USE_ORIGINAL";
		});
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"GET /api/v1/clipper/projects/{projectId}/visual-matches": {
		params: {
			projectId: string;
		};
		query: {
			revision: number;
		};
		response: {
			success: true;
			data: ClipperGetVisualMatchesResult;
		};
	};
	"POST /api/v1/clipper/podcasts": {
		body: {
			feedUrl: string;
		};
		response: {
			success: true;
			data: ClipperListEpisodesResult;
		};
	};
	"POST /api/v1/clipper/sources/post": {
		body: {
			url: string;
		};
		response: {
			success: true;
			data: ClipperResolvePostResult;
		};
	};
	"POST /api/v1/clipper/imports": {
		idempotencyKey: string;
		body: {
			source: ({
				kind: "file";
				url: string;
			} | {
				kind: "episode";
				feedUrl: string;
				episodeKey: string;
			});
			title?: string;
			aspect?: "9:16" | "16:9" | "1:1" | "4:5";
			isNsfw?: boolean;
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/imports/{operationId}/cancel": {
		idempotencyKey: string;
		params: {
			operationId: string;
		};
		body: {
			confirm: "CANCEL_IMPORT";
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"POST /api/v1/clipper/stories/preview": {
		body: {
			sourceProjectId: string;
			revision: number;
			title: string;
			aspect: "9:16" | "16:9" | "4:5" | "1:1";
			cutIds: Array<string>;
		};
		response: {
			success: true;
			data: ClipperPrepareStoryResult;
		};
	};
	"POST /api/v1/clipper/stories": {
		idempotencyKey: string;
		body: {
			sourceProjectId: string;
			revision: number;
			title: string;
			aspect: "9:16" | "16:9" | "4:5" | "1:1";
			cutIds: Array<string>;
			jobVersion: number;
			fingerprint: string;
			confirm: "ASSEMBLE_STORY";
		};
		response: {
			success: true;
			data: ClipperGetOperationResult;
		};
	};
	"GET /api/v1/clipper/projects/{projectId}/source-map": {
		params: {
			projectId: string;
		};
		query: {
			revision: number;
			offset?: number;
		};
		response: {
			success: true;
			data: ClipperReadSourceMapResult;
		};
	};
	"GET /api/v1/clipper/rules": {
		query?: {
			cursor?: string;
			channelCursor?: string;
		};
		response: {
			success: true;
			data: ClipperListRulesResult;
		};
	};
	"POST /api/v1/clipper/rules": {
		idempotencyKey: string;
		body: {
			rule: {
				name: string;
				channelIds: Array<string>;
				thresholdSeconds: number;
				comparison: "over" | "at_least";
				perRunCredits: number;
				monthlyCredits: number;
				options?: {
					mode?: "clips" | "transcript" | "both";
					aspect?: "9:16" | "16:9" | "1:1" | "4:5";
					count?: number;
					layout?: "fit" | "fill" | "split" | "auto";
					minSeconds?: number;
					maxSeconds?: number;
					language?: string;
					captions?: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
					captionMotion?: "none" | "pop" | "rise" | "reveal";
					backdrop?: "blur" | "black";
					profanity?: "off" | "mute" | "beep";
					prompt?: string;
				};
			};
			fingerprint: string;
			confirm: "SAVE_PAUSED";
		};
		response: {
			success: true;
			data: ClipperSaveRuleResult;
		};
	};
	"POST /api/v1/clipper/rules/preview": {
		body: {
			rule: {
				name: string;
				channelIds: Array<string>;
				thresholdSeconds: number;
				comparison: "over" | "at_least";
				perRunCredits: number;
				monthlyCredits: number;
				options?: {
					mode?: "clips" | "transcript" | "both";
					aspect?: "9:16" | "16:9" | "1:1" | "4:5";
					count?: number;
					layout?: "fit" | "fill" | "split" | "auto";
					minSeconds?: number;
					maxSeconds?: number;
					language?: string;
					captions?: "bold-pop" | "minimal" | "clean-pill" | "outline-accent" | "broadcast" | "documentary" | "byline" | "folio" | "sonnet" | "letterpress" | "column" | "nocturne" | "highlighter" | "inverted" | "dispatch" | "blueprint" | "sea-glass" | "carbon" | "lime-light" | "bubblegum" | "ice-break" | "race-day" | "cutout" | "sunburst" | "karaoke-box" | "afterglow" | "tide" | "ink-flow" | "spotlight" | "hot-mic" | "terminal" | "timecode" | "field-notes" | "analog" | "carbon-copy" | "playback" | "none";
					captionMotion?: "none" | "pop" | "rise" | "reveal";
					backdrop?: "blur" | "black";
					profanity?: "off" | "mute" | "beep";
					prompt?: string;
				};
			};
			samples?: Array<{
				durationSeconds: (number | null);
				isDerivative?: boolean;
			}>;
		};
		response: {
			success: true;
			data: ClipperPreviewRuleResult;
		};
	};
	"POST /api/v1/clipper/rules/{ruleId}/pause": {
		idempotencyKey: string;
		params: {
			ruleId: string;
		};
		body: {
			version: number;
			confirm: "PAUSE";
		};
		response: {
			success: true;
			data: ClipperSaveRuleResult;
		};
	};
	"GET /api/v1/clipper/webhooks": {
		response: {
			success: true;
			data: ClipperListWebhooksResult;
		};
	};
	"POST /api/v1/clipper/webhooks": {
		idempotencyKey: string;
		body: {
			url: string;
			events: Array<"clipper.project.ready" | "clipper.render.ready" | "clipper.job.failed" | "clipper.job.skipped" | "clipper.job.canceled">;
			confirm: "SAVE_WEBHOOK";
		};
		response: {
			success: true;
			data: ClipperSubscribeWebhookResult;
		};
	};
	"DELETE /api/v1/clipper/webhooks/{subscriptionId}": {
		idempotencyKey: string;
		params: {
			subscriptionId: string;
		};
		body: {
			confirm: "DELETE";
		};
		response: {
			success: true;
			data: ClipperSubscribeWebhookResult;
		};
	};
}

export type PosttuOperationKey = keyof PosttuPaths;

export type PosttuPathForMethod<M extends PosttuHttpMethod> = Extract<PosttuOperationKey, `${M} ${string}`> extends `${M} ${infer P}` ? P : never;

export type PosttuOperation<M extends PosttuHttpMethod, P extends PosttuPathForMethod<M>> = `${M} ${P}` extends PosttuOperationKey ? PosttuPaths[`${M} ${P}`] : never;
