// Type-only exports from SDK 4. These describe the older payloads, including
// provider fields that are now intentionally opaque. They do not validate data.
import type { FanvuePostSummary, InstagramAnalyticsMetricBucket, ThreadsKeywordSearchItem, ThreadsLocation, TwitterDmEvent, TwitterTweet, TwitterUser } from "./generated/openapi";

/** @deprecated For new code, infer the response from the current client method. */
export type FanvueChatMessageResource = {
	uuid: string;
	text: string | null;
	sentAt: string | null;
	sender?: {
		uuid?: string;
		handle?: string;
		displayName?: string;
		role?: string;
		[key: string]: unknown;
	};
	recipient?: unknown;
	hasMedia?: boolean | null;
	mediaType?: "image" | "video" | "audio" | null;
	mediaUuids: Array<string>;
	mediaPreviewUuid?: string | null;
	price?: number | null;
	isPayToView?: boolean;
	isPurchased?: boolean;
	[key: string]: unknown;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type FanvuePostsListResponse = {
	posts: Array<FanvuePostSummary>;
	nextCursor: string | null;
	hasMore: boolean;
	total: number;
	raw?: unknown;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type InstagramAnalyticsResponse = {
	data: Array<InstagramAnalyticsMetricBucket>;
	paging?: {
		previous?: string;
		next?: string;
	};
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansChatSummary = {
	withUser: OnlyfansUser;
	canNotSendReason?: unknown;
	canSendMessage: boolean;
	canGoToProfile: boolean;
	unreadMessagesCount: number;
	hasUnreadTips: boolean;
	isMutedNotifications: boolean;
	lastMessage: {
		id: number;
		isOpened: boolean;
		createdAt: string;
		text: string;
		giphyId?: unknown;
		lockedText: boolean;
		isFree: boolean;
		mediaCount: number;
		isTip: boolean;
		fromUser: {
			id: number;
			_view: string;
		};
	};
	lastReadMessageId: number;
	hasPurchasedFeed: boolean;
	countPinnedMessages: number;
};

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansChatsList = {
	hasMore: boolean;
	nextOffset: number;
	list: Array<OnlyfansChatSummary>;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansDeletePostResult = {
	success: boolean;
	counters: {
		audiosCount: number;
		photosCount: number;
		videosCount: number;
		mediasCount: number;
		postsCount: number;
		streamsCount: number;
		archivedPostsCount: number;
	};
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansGetChat = {
	list: Array<{
		responseType: string;
		text: string;
		giphyId?: unknown;
		lockedText: boolean;
		isFree: boolean;
		price: number;
		isMediaReady: boolean;
		mediaCount: number;
		media: Array<{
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
		previews: Array<unknown>;
		isTip: boolean;
		isReportedByMe: boolean;
		isCouplePeopleMedia: boolean;
		queueId: number;
		isMarkdownDisabled: boolean;
		releaseForms: Array<unknown>;
		fromUser: {
			id: number;
			_view: string;
		};
		isFromQueue: boolean;
		id: number;
		isOpened: boolean;
		isNew: boolean;
		createdAt: string;
		changedAt: string;
		cancelSeconds: number;
		isLiked: boolean;
		canPurchase: boolean;
		canPurchaseReason: string;
		canReport: boolean;
		canBePinned: boolean;
		isPinned: boolean;
		canUnsendQueue?: boolean;
		unsendSecondsQueue?: number;
		replyToMessage?: {
			responseType: string;
			text: string;
			giphyId?: unknown;
			lockedText: boolean;
			isFree: boolean;
			price: number;
			isMediaReady: boolean;
			mediaCount: number;
			media: Array<{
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
			previews: Array<unknown>;
			isTip: boolean;
			isReportedByMe: boolean;
			isCouplePeopleMedia: boolean;
			queueId: number;
			isMarkdownDisabled: boolean;
			releaseForms: Array<unknown>;
			fromUser: {
				id: number;
				_view: string;
			};
			isFromQueue: boolean;
			id: number;
			isOpened: boolean;
			isNew: boolean;
			createdAt: string;
			changedAt: string;
			cancelSeconds: number;
			isLiked: boolean;
			canPurchase: boolean;
			canPurchaseReason: string;
			canReport: boolean;
			canBePinned: boolean;
			isPinned: boolean;
			canUnsendQueue?: boolean;
			unsendSecondsQueue?: number;
		};
	}>;
	hasMore: boolean;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansMessageStats = {
	id: number;
	date: string;
	responseType?: string;
	text: string;
	rawText?: string;
	giphyId?: string | null;
	isFree: boolean;
	isMediaReady?: boolean;
	mediaCount: number;
	media: Array<unknown>;
	previews?: Array<unknown>;
	isTip?: boolean;
	isReportedByMe?: boolean;
	viewedCount: number;
	sentCount: number;
	isCanceled?: boolean;
	template?: string;
	reactions?: Record<string, number>;
	reactionsCount?: number;
	releaseForms?: Array<unknown>;
	messageId?: number;
	toUserId?: number;
	canUnsend?: boolean;
	unsendSeconds?: number;
	price?: (string | number);
	purchasedCount?: number;
	purchasesSumm?: number;
	canSendMessageToBuyers?: boolean;
	[key: string]: unknown;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansPost = {
	responseType: string;
	id: number;
	postedAt: string;
	postedAtPrecise: string;
	author: OnlyfansPostAuthor;
	text: string;
	rawText: string;
	favoritesCount: number;
	mediaCount: number;
	isMediaReady: boolean;
	isOpened: boolean;
	hasUrl: boolean;
	cantCommentReason: string;
	mentionedUsers: Array<OnlyfansPostAuthor>;
	linkedUsers: Array<OnlyfansPostAuthor>;
	media: Array<OnlyfansPostMedia>;
	canViewMedia: boolean;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansPostAuthor = {
	id: number;
	_view: string;
};

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansPostMedia = {
	id: number;
	type: string;
	convertedToVideo: boolean;
	canView: boolean;
	hasError: boolean;
	createdAt: string;
	isReady: boolean;
	info: {
		source: OnlyfansPostSource;
		preview: {
			width: number;
			height: number;
			size: number;
		};
	};
	source: OnlyfansPostSource;
	squarePreview: string;
	full: string;
	preview: string;
	thumb: string;
	hasCustomPreview: boolean;
	files: {
		preview: {
			url: string;
		};
	};
	videoSources: Record<string, string>;
};

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansPostSource = {
	source: string;
	width: number;
	height: number;
	size: number;
	duration: number;
};

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansUser = {
	id: number;
	username: string;
	name: string;
	displayName?: string;
	about?: string | null;
	avatar: string | null;
	avatarThumbs?: {
		c50: string;
		c144: string;
	} | null;
	header?: string | null;
	headerThumbs?: {
		w480: string;
		w760: string;
	} | null;
	isVerified: boolean;
	subscribePrice?: number;
	currentSubscribePrice?: number | null;
	subscribersCount?: number | null;
	photosCount?: number;
	videosCount?: number;
	audiosCount?: number;
	archivedPostsCount?: number;
	postsCount?: number;
	mediasCount?: number;
	favoritesCount?: number;
	favoritedCount?: number;
	lastSeen?: string | null;
	joinDate?: string;
	location?: string | null;
	website?: string | null;
	wishlist?: string | null;
	isBlocked?: boolean;
	isRestricted?: boolean;
	isFriend?: boolean;
	subscribedBy?: boolean;
	subscribedOn?: boolean;
	lists?: Array<{
		id: string;
		type: string;
		name: string;
		hasUser: boolean;
		canAddUser: boolean;
		cannotAddUserReason: string | null;
	}>;
	[key: string]: unknown;
};

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansUserList = {
	hasMore: boolean;
	list: Array<OnlyfansUser>;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type OnlyfansVaultFile = {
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
};

/** @deprecated For new code, infer the response from the current client method. */
export type RedditComment = {
	id: string;
	author: {
		name: string;
		id: string;
		avatar: string;
	};
	body: string;
	score: number;
	created_utc: number;
	permalink: string;
	parent_id: string;
	is_submitter: boolean;
	depth: number;
	replies: Array<RedditComment>;
	media?: unknown;
	[key: string]: unknown;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type ThreadsKeywordSearchResponse = {
	data: Array<ThreadsKeywordSearchItem>;
	paging?: {
		cursors?: {
			before?: string;
			after?: string;
		};
		next?: string;
	};
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type ThreadsLocationSearchResponsePayload = {
	data: Array<ThreadsLocation> | null;
	success: boolean;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type TwitterDmConversationsResponse = {
	data: TwitterDmEventsPayload;
	message: string;
	status: number;
	success?: boolean;
} | null;

/** @deprecated For new code, infer the response from the current client method. */
export type TwitterDmEventsPayload = {
	data?: Array<TwitterDmEvent>;
	includes?: {
		media?: Array<Record<string, unknown>>;
		users?: Array<TwitterUser>;
		tweets?: Array<TwitterTweet>;
		[key: string]: unknown;
	};
	meta?: {
		result_count?: number;
		next_token?: string;
		previous_token?: string;
		[key: string]: unknown;
	};
	[key: string]: unknown;
};
