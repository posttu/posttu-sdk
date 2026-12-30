import { clipperPolicies, clipperSchemas, type ClipperPolicy } from "./generated/namespaces";
import type {
	ClipperEstimateResult,
	ClipperGetOperationResult,
	ClipperSaveRuleResult,
	ClipperSubscribeWebhookResult,
} from "./generated/openapi";

type Fields = Record<string, unknown>;
type Contract = {
	type?: string;
	enum?: readonly unknown[];
	const?: unknown;
	anyOf?: readonly Contract[];
	items?: Contract;
	minItems?: number;
	maxItems?: number;
	minimum?: number;
	maximum?: number;
	exclusiveMinimum?: number;
	minLength?: number;
	maxLength?: number;
	pattern?: string;
	format?: string;
	properties?: Record<string, Contract>;
	required?: readonly string[];
};

const paid = new Set(Object.values(clipperPolicies).filter((op) => op.effect === "paid").map((op) => op.action));
const patterns = new Map<string, RegExp>();

function object(value: unknown): value is Fields {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}

// Only these four public receipt shapes are embedded in the client. Allow additional
// fields so a new informational field on the server does not invalidate older clients.
function matches(value: unknown, contract: Contract): boolean {
	if (contract.anyOf) return contract.anyOf.some((choice) => matches(value, choice));
	if (contract.const !== undefined) return value === contract.const;
	if (contract.enum) return contract.enum.includes(value);
	switch (contract.type) {
		case "object":
			return object(value) && !contract.required?.some((key) => !Object.hasOwn(value, key)) &&
				Object.entries(contract.properties ?? {}).every(([key, field]) =>
					!Object.hasOwn(value, key) || matches(value[key], field));
		case "array":
			return Array.isArray(value) && value.length >= (contract.minItems ?? 0) &&
				value.length <= (contract.maxItems ?? Infinity) &&
				value.every((element) => !!contract.items && matches(element, contract.items));
		case "string": {
			if (typeof value !== "string" || value.length < (contract.minLength ?? 0) ||
				value.length > (contract.maxLength ?? Infinity)) return false;
			if (!contract.pattern) return true;
			const pattern = patterns.get(contract.pattern) ?? new RegExp(contract.pattern, "u");
			patterns.set(contract.pattern, pattern);
			return pattern.test(value);
		}
		case "number":
		case "integer":
			return typeof value === "number" && Number.isFinite(value) &&
				(contract.type !== "integer" || Number.isSafeInteger(value)) &&
				value > (contract.exclusiveMinimum ?? -Infinity) &&
				value >= (contract.minimum ?? -Infinity) && value <= (contract.maximum ?? Infinity);
		case "null": return value === null;
		case "boolean": return typeof value === "boolean";
		default: return false;
	}
}

function credits(value: number): boolean {
	return Math.round(value * 100) / 100 === value;
}

function validCharge(op: ClipperGetOperationResult, request: Fields | undefined): boolean {
	const { action, status, billing, inputRevision, revision, cutId, targetOperationId } = op;
	if (!billing || revision === null || op.mediaId || op.changes.length || op.correctionCount ||
		status === "rendering" || status === "deleted") return false;
	const { chargedCredits, maxCredits, estimateId } = billing;
	if (!credits(chargedCredits) || !credits(maxCredits) || chargedCredits > maxCredits ||
		(chargedCredits > 0 && (billing.status !== "settled" || status === "queued"))) return false;
	if (request && (estimateId !== request.estimateId || request.maxCredits !== maxCredits)) return false;
	const finalStep = status === "ready" || status === "canceled" ? 1 : 0;
	if (action === "start_clipper") return inputRevision === null && !cutId && revision === finalStep;
	if (inputRevision === null) return false;
	if (action === "retry_clipper_job") {
		return !!targetOperationId && revision === inputRevision + finalStep;
	}
	const requiresCut = action === "translate_clipper_captions" || action === "reframe_clipper_cut";
	return requiresCut === !!cutId && revision === inputRevision + 1 + finalStep;
}

function operationMatches(
	op: ClipperGetOperationResult,
	policy: ClipperPolicy,
	id: string | undefined,
	body: Fields | undefined,
): boolean {
	const { action, projectId, status, inputRevision, revision, targetOperationId, operationId, mediaId, cutId } = op;
	const direct = policy.effect !== "read";
	if (direct && policy.action !== action) return false;
	if (policy.action === "get_clipper_operation" && id && id !== operationId) return false;
	if (policy.action === "find_clipper_operation" && body && body.action !== action) return false;
	if (direct && id && id !== (action === "cancel_clipper_import" ? targetOperationId : projectId)) return false;
	if (direct && body && (
		("revision" in body && body.revision !== inputRevision) ||
		("cutId" in body && body.cutId !== cutId) ||
		("operationId" in body && body.operationId !== targetOperationId) ||
		("sourceProjectId" in body && body.sourceProjectId !== op.sourceProjectId)
	)) return false;
	if (op.resumeWithSameKey) {
		if (status !== "queued" || op.pollAfterSeconds !== null) return false;
	} else if (["queued", "processing", "rendering"].includes(status) !== (op.pollAfterSeconds !== null)) return false;
	if (!!op.drafts !== (action === "create_clipper_drafts") || !!op.sourceProjectId !== (action === "create_clipper_story")) return false;
	const targeted = ["cancel_clipper_import", "cancel_clipper_job", "retry_clipper_job"].includes(action);
	if (targeted !== !!targetOperationId || targetOperationId === operationId || paid.has(action) !== !!op.billing) return false;
	if (action === "import_clipper_source" || action === "cancel_clipper_import") {
		return !projectId && revision === null && inputRevision === null && op.jobVersion === null &&
			!cutId && !op.needsRecovery && !op.changes.length && !op.correctionCount &&
			op.reviewPath === "/dashboard/clipper?agents=activity" && (status === "ready") === !!mediaId &&
			(action === "cancel_clipper_import" ? status === "canceled" : !["rendering", "skipped", "deleted"].includes(status));
	}
	if (!projectId || revision === null || op.jobVersion === null ||
		op.reviewPath !== (status === "deleted" ? null : "/dashboard/clipper?project=" + projectId)) return false;
	if (paid.has(action)) return validCharge(op, direct ? body : undefined);
	if (inputRevision === null) return false;
	if (action === "create_clipper_story") {
		return op.sourceProjectId !== projectId && !cutId && !op.needsRecovery &&
			!["rendering", "skipped", "deleted"].includes(status) && (status === "ready") === !!mediaId &&
			revision === (status === "canceled" || status === "ready" ? 1 : 0);
	}
	if (action === "render_clipper_cut") {
		return !!cutId && status !== "deleted" && status !== "processing" && (status === "ready") === !!mediaId &&
			(revision === inputRevision || (status === "canceled" && revision === inputRevision + 1));
	}
	if (mediaId) return false;
	if (action === "delete_clipper_project") {
		return status === "deleted" && revision === inputRevision && !cutId && (!direct || !body || op.jobVersion === body.jobVersion);
	}
	if (action === "cancel_clipper_job") return status === "canceled" && revision === inputRevision + 1;
	if (status !== "ready") return false;
	if (action === "create_clipper_drafts") {
		if (revision !== inputRevision || cutId || !op.drafts?.length) return false;
		if (!direct || !body) return true;
		if (!Array.isArray(body.items) || op.jobVersion !== body.jobVersion || body.items.length !== op.drafts.length) return false;
		const received = new Set(op.drafts.map((draft) => JSON.stringify([draft.cutId, draft.channelId])));
		return body.items.every((item: unknown) => object(item) && received.delete(JSON.stringify([item.cutId, item.channelId])));
	}
	if (action === "update_clipper_translation" && !cutId) return false;
	if (action === "apply_clipper_variants" && (!op.changes.length || !op.changes.every((row) =>
		row.after?.status === "kept" && row.after.start < row.after.end))) return false;
	return revision === inputRevision + 1;
}

function estimateMatches(quote: ClipperEstimateResult, id: string | undefined, body: Fields | undefined): boolean {
	const { status, estimateId, action, speechCredits, analysisEstimate, maxCredits } = quote;
	if ((id && id !== estimateId) || (body && body.action !== action)) return false;
	if (body && ["mediaId", "projectId", "revision", "jobVersion", "cutId"].some((name) =>
		Object.hasOwn(body, name) && body[name] !== quote[name as keyof ClipperEstimateResult])) return false;
	if (body) {
		if (status !== "expired" && (body.requestApproval === true) === (status === "quoted")) return false;
		if (action === "translate" && (!object(body.task) || body.task.cutId !== quote.cutId)) return false;
		if (body.operationId !== undefined && body.operationId === quote.operationId) return false;
	}
	if (action !== "retry" && (action === "translate" || action === "reframe") !== !!quote.cutId) return false;
	const needsReview = status === "pending" || status === "approved";
	return [speechCredits, analysisEstimate, maxCredits].every(credits) &&
		Math.round(speechCredits * 100) + Math.round(analysisEstimate * 100) === Math.round(maxCredits * 100) &&
		(quote.reuseStatus === "required" || speechCredits === 0) &&
		(quote.projectId === null) === (action === "start") &&
		(quote.revision === null) === (action === "start") &&
		(quote.jobVersion === null) === (action === "start") &&
		!!quote.approvalId === (status === "approved") && !!quote.operationId === (status === "consumed") &&
		quote.reviewPath === (needsReview ? "/dashboard/clipper?agents=requests&estimate=" + estimateId : null);
}

function ruleMatches(rule: ClipperSaveRuleResult, id: string | undefined, body: Fields | undefined): boolean {
	if ((id && id !== rule.ruleId) || rule.status !== "paused" || rule.reviewPath !== "/dashboard/workflows/" + rule.ruleId ||
		!credits(rule.perRunCredits) || !credits(rule.monthlyCredits) || rule.perRunCredits > rule.monthlyCredits) return false;
	if (!body) return true;
	if (id) return typeof body.version === "number" && rule.version > body.version;
	const input = body.rule;
	return object(input) && typeof input.name === "string" && input.name.trim() === rule.name &&
		input.comparison === rule.comparison && input.thresholdSeconds === rule.thresholdSeconds &&
		input.perRunCredits === rule.perRunCredits && input.monthlyCredits === rule.monthlyCredits &&
		JSON.stringify(input.channelIds) === JSON.stringify(rule.channelIds) &&
		(object(input.options) ? input.options.mode ?? "both" : "both") === rule.mode;
}

function subscriptionMatches(sub: ClipperSubscribeWebhookResult, deleting: boolean, id: string | undefined, body: Fields | undefined): boolean {
	if (deleting) return (!id || id === sub.subscriptionId) && sub.status === "removed";
	// Replaying a subscription returns its current state, even if it has since been removed.
	try {
		const url = new URL(sub.origin);
		if (url.protocol !== "https:" || url.origin !== sub.origin) return false;
		if (!body) return true;
		if (typeof body.url !== "string" || new URL(body.url).origin !== sub.origin || !Array.isArray(body.events)) return false;
		const events = new Set<unknown>(body.events);
		return events.size === sub.events.length && sub.events.every((event) => events.delete(event));
	} catch {
		return false;
	}
}

/** Check the exact sent command, including the approved ceiling, before reporting success. */
export function validClipperResponse(policy: ClipperPolicy, path: string, data: unknown, sent?: string): boolean {
	if (!object(data) || policy.required.some((key) => !Object.hasOwn(data, key))) return false;
	if (!policy.receipt) return true;
	if (!matches(data, clipperSchemas[policy.receipt])) return false;
	const part = path.split("/")[5];
	const id = part?.startsWith("{") || path === "/api/v1/clipper/operations/lookup" ? undefined : part;
	let body: unknown;
	if (sent !== undefined) {
		try { body = JSON.parse(sent) as unknown; } catch { return false; }
	}
	if (body !== undefined && !object(body)) return false;
	switch (policy.receipt) {
		case "ClipperGetOperationResult":
			return operationMatches(data as ClipperGetOperationResult, policy, id, body);
		case "ClipperEstimateResult":
			return estimateMatches(data as ClipperEstimateResult, id, body);
		case "ClipperSaveRuleResult":
			return ruleMatches(data as ClipperSaveRuleResult, id, body);
		case "ClipperSubscribeWebhookResult":
			return subscriptionMatches(data as ClipperSubscribeWebhookResult, policy.action === "delete_clipper_webhook", id, body);
	}
}
