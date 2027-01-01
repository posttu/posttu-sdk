#!/usr/bin/env node
/**
 * Generates strict TypeScript OpenAPI types (`src/generated/openapi.ts`) and
 * typed domain namespaces (`src/generated/namespaces.ts`) from the Posttu OpenAPI 3.1 spec.
 *
 * Usage:
 *   node scripts/generate-types.mjs [path-or-url-to-openapi.json]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const GENERATED_DIR = path.join(ROOT_DIR, "src", "generated");

const HTTP_METHODS = ["get", "post", "put", "patch", "delete"];

/**
 * Hand-curated ergonomic method names for the core API namespaces.
 * All platform and scraper namespaces are generated deterministically from path segments.
 */
const CORE_OPERATION_MAP = {
	// Workspace webhook subscriptions
	"GET /api/v1/webhooks/messages": { ns: "webhooks", method: "messages" },
	"GET /api/v1/webhooks/events": { ns: "webhooks", method: "events" },
	"GET /api/v1/webhooks": { ns: "webhooks", method: "list" },
	"POST /api/v1/webhooks": { ns: "webhooks", method: "create" },
	"GET /api/v1/webhooks/{id}": { ns: "webhooks", method: "get" },
	"PATCH /api/v1/webhooks/{id}": { ns: "webhooks", method: "update" },
	"DELETE /api/v1/webhooks/{id}": { ns: "webhooks", method: "delete" },

	// posts
	"POST /api/v1/posts": { ns: "posts", method: "list" },
	"POST /api/v1/posts/create": { ns: "posts", method: "create" },
	"GET /api/v1/posts/{id}": { ns: "posts", method: "get" },
	"PATCH /api/v1/posts/{id}": { ns: "posts", method: "update" },
	"DELETE /api/v1/posts/{id}": { ns: "posts", method: "delete" },
	"POST /api/v1/posts/update": { ns: "posts", method: "updatePost" },
	"POST /api/v1/posts/approve": { ns: "posts", method: "approve" },
	"POST /api/v1/posts/reject": { ns: "posts", method: "reject" },
	"PATCH /api/v1/posts/draft": { ns: "posts", method: "draft" },
	"POST /api/v1/posts/bulk": { ns: "posts", method: "bulk" },
	"GET /api/v1/posts/bulk/status": { ns: "posts", method: "bulkStatus" },

	// calendar
	"POST /api/v1/calendar": { ns: "calendar", method: "list" },

	// media
	"GET /api/media": { ns: "media", method: "list" },
	"POST /api/media/upload": { ns: "media", method: "upload" },
	"GET /api/media/{id}/status": { ns: "media", method: "status" },
	"POST /api/v1/media/finalize": { ns: "media", method: "finalize" },

	// tags
	"GET /api/v1/tags": { ns: "tags", method: "list" },
	"POST /api/v1/tags": { ns: "tags", method: "create" },
	"PATCH /api/v1/tags/{id}": { ns: "tags", method: "update" },
	"DELETE /api/v1/tags/{id}": { ns: "tags", method: "delete" },
	"PATCH /api/v1/tags/item": { ns: "tags", method: "updateItem" },

	// inbox
	"POST /api/v1/inbox/search": { ns: "inbox", method: "search" },
	"GET /api/v1/inbox": { ns: "inbox", method: "list" },
	"PATCH /api/v1/inbox/mark-read": { ns: "inbox", method: "markRead" },
	"PATCH /api/v1/inbox/update-pin": { ns: "inbox", method: "updatePin" },
	"PATCH /api/v1/inbox/update-priority": { ns: "inbox", method: "updatePriority" },
	"PATCH /api/v1/inbox/update-archived": { ns: "inbox", method: "updateArchived" },
	"POST /api/v1/inbox/send-comment": { ns: "inbox", method: "sendComment" },
	"POST /api/v1/inbox/send-message": { ns: "inbox", method: "sendMessage" },
	"POST /api/v1/broadcasts": { ns: "broadcasts", method: "create" },
	"GET /api/v1/broadcasts/list": { ns: "broadcasts", method: "list" },
	"GET /api/v1/broadcasts/progress": { ns: "broadcasts", method: "progress" },
	"POST /api/v1/broadcasts/cancel": { ns: "broadcasts", method: "cancel" },
	"POST /api/v1/broadcasts/edit": { ns: "broadcasts", method: "edit" },
	"POST /api/v1/broadcasts/resume": { ns: "broadcasts", method: "resume" },
	"POST /api/v1/broadcasts/retry-failed": { ns: "broadcasts", method: "retryFailed" },
	"POST /api/v1/inbox/message-history": { ns: "inbox", method: "messageHistory" },
	"POST /api/v1/inbox/delete-item": { ns: "inbox", method: "deleteItem" },
	"POST /api/v1/inbox/hide-item": { ns: "inbox", method: "hideItem" },
	"POST /api/v1/inbox/report-item": { ns: "inbox", method: "reportItem" },
	"POST /api/v1/inbox/like-item": { ns: "inbox", method: "likeItem" },
	"POST /api/v1/inbox/unlike-item": { ns: "inbox", method: "unlikeItem" },

	// listening
	"GET /api/v1/inbox/listening/keywords": { ns: "listening", method: "listKeywords" },
	"POST /api/v1/inbox/listening/keywords": { ns: "listening", method: "createKeyword" },
	"GET /api/v1/inbox/listening/keywords/{id}": { ns: "listening", method: "getKeyword" },
	"PATCH /api/v1/inbox/listening/keywords/{id}": { ns: "listening", method: "updateKeyword" },
	"DELETE /api/v1/inbox/listening/keywords/{id}": { ns: "listening", method: "deleteKeyword" },
	"GET /api/v1/inbox/listening/analytics": { ns: "listening", method: "analytics" },

	// workflows
	"GET /api/v1/workflow": { ns: "workflows", method: "list" },
	"POST /api/v1/workflow": { ns: "workflows", method: "create" },
	"GET /api/v1/workflow/{id}": { ns: "workflows", method: "get" },
	"PATCH /api/v1/workflow/{id}": { ns: "workflows", method: "update" },
	"DELETE /api/v1/workflow/{id}": { ns: "workflows", method: "delete" },
	"POST /api/v1/workflow/{id}/publish": { ns: "workflows", method: "publish" },
	"POST /api/v1/workflow/{id}/active": { ns: "workflows", method: "setActive" },
	"GET /api/v1/workflow/{id}/webhook": { ns: "workflows", method: "getWebhook" },
	"POST /api/v1/workflow/{id}/trigger": { ns: "workflows", method: "trigger" },
	"POST /api/v1/workflow/{id}/step": { ns: "workflows", method: "addStep" },
	"DELETE /api/v1/workflow/{id}/step/{stepId}": { ns: "workflows", method: "deleteStep" },
	"POST /api/v1/workflow/{id}/test": { ns: "workflows", method: "test" },
	"GET /api/v1/workflow/{id}/runs": { ns: "workflows", method: "listRuns" },
	"GET /api/v1/workflow/runs/{runId}": { ns: "workflows", method: "getRun" },
	"POST /api/v1/workflow/runs/{runId}/cancel": { ns: "workflows", method: "cancelRun" },
	"GET /api/v1/workflow/pieces": { ns: "workflows", method: "listPieces" },
	"GET /api/v1/workflow/pieces/{pieceName}": { ns: "workflows", method: "getPiece" },
	"GET /api/v1/workflow/connections": { ns: "workflows", method: "listConnections" },

	// automations (Simple Automations)
	"GET /api/v1/automations/templates": { ns: "automations", method: "listTemplates" },
	"GET /api/v1/automations": { ns: "automations", method: "list" },
	"POST /api/v1/automations": { ns: "automations", method: "create" },
	"GET /api/v1/automations/{id}": { ns: "automations", method: "get" },
	"PATCH /api/v1/automations/{id}": { ns: "automations", method: "update" },
	"DELETE /api/v1/automations/{id}": { ns: "automations", method: "delete" },
	"POST /api/v1/automations/{id}/active": { ns: "automations", method: "setActive" },
	"POST /api/v1/automations/{id}/convert-to-dag": { ns: "automations", method: "convertToDag" },
	"POST /api/v1/automations/{id}/dry-run": { ns: "automations", method: "dryRun" },
	"POST /api/v1/automations/{id}/posts": { ns: "automations", method: "attachPosts" },

	// profile
	"POST /api/v1/profile/overview": { ns: "profile", method: "overview" },
};

const NAMESPACE_ORDER = [
	"posts",
	"calendar",
	"media",
	"tags",
	"inbox",
	"broadcasts",
	"listening",
	"automations",
	"clipper",
	"webhooks",
	"workflows",
	"profile",
	"onlyfans",
	"fansly",
	"fanvue",
	"twitter",
	"instagram",
	"linkedin",
	"tiktok",
	"youtube",
	"threads",
	"bluesky",
	"facebook",
	"pinterest",
	"reddit",
	"snapchat",
	"mastodon",
	"googleBusiness",
	"redgifs",
	"scrape",
];

function toCamelCase(str) {
	return str
		.replace(/[-/_]+([a-zA-Z0-9])/g, (_, c) => c.toUpperCase())
		.replace(/^([A-Z])/, (_, c) => c.toLowerCase());
}

function toPascalCase(str) {
	const camel = toCamelCase(str);
	return camel.charAt(0).toUpperCase() + camel.slice(1);
}

function isValidIdent(key) {
	return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key);
}

function formatPropKey(key) {
	return isValidIdent(key) ? key : JSON.stringify(key);
}

function sanitizeComment(text) {
	if (!text) return "";
	return String(text).replace(/\*\//g, "*\\/").replace(/\s+/g, " ").trim();
}

async function loadSpec(source) {
	if (/^https?:\/\//i.test(source)) {
		const res = await fetch(source);
		if (!res.ok) {
			throw new Error(`Failed to fetch OpenAPI spec from ${source}: HTTP ${res.status}`);
		}
		return await res.json();
	}
	return JSON.parse(fs.readFileSync(source, "utf8"));
}

/**
 * Checks whether an OpenAPI schema has any required properties (resolving $ref and allOf).
 */
function schemaHasRequiredProps(schema, components, visited = new Set()) {
	if (!schema || typeof schema !== "object") return false;
	if (schema.$ref) {
		const refName = schema.$ref.replace(/^#\/components\/schemas\//, "");
		if (visited.has(refName)) return false;
		visited.add(refName);
		return schemaHasRequiredProps(components[refName], components, visited);
	}
	if (Array.isArray(schema.allOf)) {
		return schema.allOf.some((sub) => schemaHasRequiredProps(sub, components, visited));
	}
	if (Array.isArray(schema.oneOf) || Array.isArray(schema.anyOf)) {
		return true;
	}
	if (Array.isArray(schema.required) && schema.required.length > 0) {
		return true;
	}
	if (schema.type && schema.type !== "object") {
		return true;
	}
	return false;
}

/**
 * Converts an OpenAPI 3.1 JSON schema object into a strict TypeScript type expression.
 * Never emits `any` — falls back to `unknown` or `Record<string, unknown>`.
 */
function schemaToTs(schema, indent = 0) {
	if (!schema || typeof schema !== "object") {
		return "unknown";
	}
	if (schema.$ref) {
		return schema.$ref.replace(/^#\/components\/schemas\//, "");
	}

	const nullableSuffix = schema.nullable === true ? " | null" : "";

	if (Array.isArray(schema.enum)) {
		const union = schema.enum.map((v) => JSON.stringify(v)).join(" | ");
		return nullableSuffix ? `(${union})${nullableSuffix}` : union;
	}

	if ("const" in schema) {
		const lit = JSON.stringify(schema.const);
		return nullableSuffix ? `(${lit})${nullableSuffix}` : lit;
	}

	if (Array.isArray(schema.oneOf) && schema.oneOf.length > 0) {
		const parts = schema.oneOf.map((s) => schemaToTs(s, indent));
		return `(${parts.join(" | ")})${nullableSuffix}`;
	}

	if (Array.isArray(schema.anyOf) && schema.anyOf.length > 0) {
		const parts = schema.anyOf.map((s) => schemaToTs(s, indent));
		return `(${parts.join(" | ")})${nullableSuffix}`;
	}

	if (Array.isArray(schema.allOf) && schema.allOf.length > 0) {
		const parts = schema.allOf.map((s) => schemaToTs(s, indent));
		return `(${parts.join(" & ")})${nullableSuffix}`;
	}

	if (Array.isArray(schema.type)) {
		const types = schema.type.map((t) => {
			if (t === "null") return "null";
			return schemaToTs({ ...schema, type: t, nullable: false }, indent);
		});
		const unique = [...new Set(types)];
		return unique.join(" | ");
	}

	const type = schema.type;

	if (type === "string") return `string${nullableSuffix}`;
	if (type === "number" || type === "integer") return `number${nullableSuffix}`;
	if (type === "boolean") return `boolean${nullableSuffix}`;
	if (type === "null") return "null";

	if (Array.isArray(schema.prefixItems) && schema.items === false) {
		return `[${schema.prefixItems.map((item) => schemaToTs(item, indent)).join(", ")}]${nullableSuffix}`;
	}
	if (type === "array" || schema.items) {
		const itemType = schema.items ? schemaToTs(schema.items, indent) : "unknown";
		return `Array<${itemType}>${nullableSuffix}`;
	}

	if (type === "object" || schema.properties || schema.additionalProperties) {
		const hasProps = schema.properties && Object.keys(schema.properties).length > 0;
		const addProps = schema.additionalProperties;

		if (!hasProps) {
			if (addProps === true || (addProps && typeof addProps === "object" && Object.keys(addProps).length === 0)) {
				return `Record<string, unknown>${nullableSuffix}`;
			}
			if (addProps && typeof addProps === "object") {
				return `Record<string, ${schemaToTs(addProps, indent)}>${nullableSuffix}`;
			}
			return `Record<string, unknown>${nullableSuffix}`;
		}

		const requiredSet = new Set(Array.isArray(schema.required) ? schema.required : []);
		const pad = "\t".repeat(indent + 1);
		const closePad = "\t".repeat(indent);
		const lines = ["{"];

		for (const [propName, propSchema] of Object.entries(schema.properties)) {
			const isReq = requiredSet.has(propName);
			const tsType = schemaToTs(propSchema, indent + 1);
			lines.push(`${pad}${formatPropKey(propName)}${isReq ? "" : "?"}: ${tsType};`);
		}

		if (addProps === true || (addProps && typeof addProps === "object" && Object.keys(addProps).length === 0)) {
			lines.push(`${pad}[key: string]: unknown;`);
		} else if (addProps && typeof addProps === "object") {
			lines.push(`${pad}[key: string]: ${schemaToTs(addProps, indent + 1)};`);
		}

		lines.push(`${closePad}}`);
		const body = lines.join("\n");
		return nullableSuffix ? `(${body})${nullableSuffix}` : body;
	}

	return "unknown";
}

function buildParamsType(params, indent = 2) {
	const pad = "\t".repeat(indent + 1);
	const closePad = "\t".repeat(indent);
	const lines = ["{"];
	for (const p of params) {
		const isReq = p.required === true;
		const tsType = p.schema ? schemaToTs(p.schema, indent + 1) : "string";
		lines.push(`${pad}${formatPropKey(p.name)}${isReq ? "" : "?"}: ${tsType};`);
	}
	lines.push(`${closePad}}`);
	return lines.join("\n");
}

function extractPathParamNames(routePath) {
	const names = [];
	const regex = /\{([^}]+)\}/g;
	let match;
	while ((match = regex.exec(routePath)) !== null) {
		names.push(match[1]);
	}
	return names;
}

async function main() {
	const source =
		process.argv[2] ||
		process.env.POSTTU_OPENAPI_SPEC ||
		"https://posttu.com/api/v1/openapi.json";

	console.log(`Loading OpenAPI spec from: ${source}`);
	const spec = await loadSpec(source);

	const components = spec.components?.schemas ?? {};
	const paths = spec.paths ?? {};

	// 1. Emit src/generated/openapi.ts
	const openapiLines = [
		"/* eslint-disable */",
		"// Auto-generated from the Posttu OpenAPI 3.1 specification.",
		"// Run `npm run generate` to regenerate.",
		"",
	];

	const sortedSchemaNames = Object.keys(components).sort();
	for (const name of sortedSchemaNames) {
		const tsType = schemaToTs(components[name], 0);
		openapiLines.push(`export type ${name} = ${tsType};`);
		openapiLines.push("");
	}

	// Collect all operations
	const operations = [];
	const platformWriteFields = {};
	for (const [routePath, pathItem] of Object.entries(paths)) {
		if (!pathItem || typeof pathItem !== "object") continue;
		for (const methodLower of HTTP_METHODS) {
			const op = pathItem[methodLower];
			if (!op) continue;
			const method = methodLower.toUpperCase();
			const opKey = `${method} ${routePath}`;

			const allParams = Array.isArray(op.parameters) ? op.parameters : [];
			const pathParams = allParams.filter((p) => p.in === "path");
			const queryParams = allParams.filter((p) => p.in === "query");
			const pathParamNames = extractPathParamNames(routePath);

			// Ensure path params extracted from URL template are represented
			const pathParamList =
				pathParams.length > 0
					? pathParams
					: pathParamNames.map((name) => ({ name, required: true, schema: { type: "string" } }));

			const rawBodySchema = op.requestBody?.content?.["application/json"]?.schema;

			// Keep compatibility with older specs that put GET query fields in requestBody.
			let queryType = null;
			let queryRequired = false;
			let bodyType = null;
			let bodyRequired = false;

			if (queryParams.length > 0) {
				queryType = buildParamsType(queryParams, 2);
				queryRequired = queryParams.some((p) => p.required === true);
			} else if (method === "GET" && rawBodySchema) {
				queryType = schemaToTs(rawBodySchema, 2);
				queryRequired = schemaHasRequiredProps(rawBodySchema, components);
			}

			if (method !== "GET" && rawBodySchema) {
				bodyType = schemaToTs(rawBodySchema, 2);
				bodyRequired = schemaHasRequiredProps(rawBodySchema, components);
			}

			const okResponse =
				op.responses?.["200"] ??
				op.responses?.["201"] ??
				op.responses?.["202"] ??
				op.responses?.["204"];
			const responseSchema = okResponse?.content?.["application/json"]?.schema;
			const responseType = responseSchema ? schemaToTs(responseSchema, 2) : "Record<string, unknown>";

			// Derive only the public acknowledgement fields. Nested data belongs to
			// the operation, and unrelated raw or bodyless routes keep their contracts.
			const platformRoot = routePath.split("/").slice(0, 4).join("/");
			if (method === "POST" && paths[platformRoot + "/account/me"] &&
				allParams.some((p) => p.in === "header" && p.name.toLowerCase() === "idempotency-key")) {
				const envelope = responseSchema?.$ref
					? components[responseSchema.$ref.replace(/^#\/components\/schemas\//, "")]
					: responseSchema;
				if (envelope?.required?.includes("success")) {
					platformWriteFields[routePath] = envelope.required.filter((field) => field !== "success");
				}
			}

			const clipper = routePath.startsWith("/api/v1/clipper/");
			const needsKey = clipper && allParams.some((p) =>
				p.in === "header" && p.name.toLowerCase() === "idempotency-key" && p.required);
			if (clipper && (!/^clipper[A-Z][A-Za-z]+$/.test(op.operationId) ||
				!["read", "write", "paid"].includes(op["x-posttu-effect"]) ||
				needsKey !== (op["x-posttu-effect"] !== "read"))) {
				throw new Error(`Check Clipper method name and request policy for ${opKey}`);
			}
			const result = responseSchema?.properties?.data?.$ref?.replace(/^#\/components\/schemas\//, "");
			operations.push({
				opKey,
				clipper,
				needsKey,
				effect: op["x-posttu-effect"],
				action: op["x-posttu-action"],
				result,
				operationId: op.operationId,
				method,
				path: routePath,
				summary: sanitizeComment(op.summary || op.description || `${method} ${routePath}`),
				pathParams: pathParamList,
				pathParamNames,
				hasParams: pathParamList.length > 0,
				paramsType: pathParamList.length > 0 ? buildParamsType(pathParamList, 2) : null,
				queryType,
				queryRequired,
				bodyType,
				bodyRequired,
				responseType,
			});
		}
	}

	openapiLines.push("export type PosttuHttpMethod = \"GET\" | \"POST\" | \"PUT\" | \"PATCH\" | \"DELETE\";");
	openapiLines.push("");
	openapiLines.push("export interface PosttuPaths {");

	for (const op of operations) {
		openapiLines.push(`\t${JSON.stringify(op.opKey)}: {`);
		if (op.needsKey) openapiLines.push("\t\tidempotencyKey: string;");
		if (op.paramsType) {
			openapiLines.push(`\t\tparams: ${op.paramsType};`);
		}
		if (op.queryType) {
			openapiLines.push(`\t\tquery${op.queryRequired ? "" : "?"}: ${op.queryType};`);
		}
		if (op.bodyType) {
			openapiLines.push(`\t\tbody${op.bodyRequired ? "" : "?"}: ${op.bodyType};`);
		}
		openapiLines.push(`\t\tresponse: ${op.responseType};`);
		openapiLines.push("\t};");
	}

	openapiLines.push("}");
	openapiLines.push("");
	openapiLines.push("export type PosttuOperationKey = keyof PosttuPaths;");
	openapiLines.push("");
	openapiLines.push(
		"export type PosttuPathForMethod<M extends PosttuHttpMethod> = Extract<PosttuOperationKey, `${M} ${string}`> extends `${M} ${infer P}` ? P : never;",
	);
	openapiLines.push("");
	openapiLines.push(
		"export type PosttuOperation<M extends PosttuHttpMethod, P extends PosttuPathForMethod<M>> = `${M} ${P}` extends PosttuOperationKey ? PosttuPaths[`${M} ${P}`] : never;",
	);
	openapiLines.push("");

	fs.mkdirSync(GENERATED_DIR, { recursive: true });
	const openapiOutPath = path.join(GENERATED_DIR, "openapi.ts");
	fs.writeFileSync(openapiOutPath, openapiLines.join("\n"), "utf8");

	// 2. Partition operations into typed domain namespaces
	const namespaces = {};
	for (const ns of NAMESPACE_ORDER) {
		if (ns !== "scrape") namespaces[ns] = [];
	}
	const scrapeRootOps = [];
	const scrapeSubNamespaces = {};

	for (const op of operations) {
		if (op.clipper) {
			const name = op.operationId.slice("clipper".length);
			const methodName = name[0].toLowerCase() + name.slice(1);
			if (namespaces.clipper.some((entry) => entry.methodName === methodName)) {
				throw new Error(`Duplicate Clipper method ${methodName}`);
			}
			namespaces.clipper.push({ ...op, methodName });
			continue;
		}
		const coreMapping = CORE_OPERATION_MAP[op.opKey];
		if (coreMapping) {
			namespaces[coreMapping.ns].push({ ...op, methodName: coreMapping.method });
			continue;
		}

		const rel = op.path.replace(/^\/api\/v1\//, "");
		const parts = rel.split("/");
		const rawNs = parts[0];

		if (rawNs === "scrape") {
			const rawPlatform = parts[1];
			const platformKey = toCamelCase(rawPlatform);
			const rest = parts.slice(2).join("/");
			if (!rest) {
				scrapeRootOps.push({ ...op, methodName: platformKey });
			} else {
				scrapeSubNamespaces[platformKey] = scrapeSubNamespaces[platformKey] || [];
				scrapeSubNamespaces[platformKey].push({
					...op,
					methodName: toCamelCase(rest),
				});
			}
			continue;
		}

		const nsName = toCamelCase(rawNs);
		// Adding a read alias must not rename or change the verb of an existing SDK method.
		const baseName = toCamelCase(parts.slice(1).join("/"));
		// A sibling /get POST already owns the Get suffix (e.g. fanvue.subscribersGet).
		const suffix = paths[op.path + "/get"]?.post ? "Query" : "Get";
		const methodName = op.method === "GET" && paths[op.path].post ? baseName + suffix : baseName;
		if (!namespaces[nsName]) {
			namespaces[nsName] = [];
		}
		namespaces[nsName].push({ ...op, methodName });
	}

	// Verify zero collisions
	for (const [ns, ops] of Object.entries(namespaces)) {
		const seen = new Set();
		for (const op of ops) {
			if (seen.has(op.methodName)) {
				throw new Error(`Method collision in namespace "${ns}": "${op.methodName}" (${op.opKey})`);
			}
			seen.add(op.methodName);
		}
	}
	for (const [plat, ops] of Object.entries(scrapeSubNamespaces)) {
		const seen = new Set();
		for (const op of ops) {
			if (seen.has(op.methodName)) {
				throw new Error(`Method collision in scrape.${plat}: "${op.methodName}" (${op.opKey})`);
			}
			seen.add(op.methodName);
		}
	}

	// Helper to emit TS method signature for an operation
	function buildMethodTypeSig(op) {
		const keyLit = JSON.stringify(op.opKey);
		const args = [];
		for (const paramName of op.pathParamNames) {
			args.push(`${paramName}: string`);
		}
		if (op.queryType) {
			args.push(`query${op.queryRequired ? "" : "?"}: PosttuPaths[${keyLit}]["query"]`);
		}
		if (op.bodyType) {
			args.push(`body${op.bodyRequired ? "" : "?"}: PosttuPaths[${keyLit}]["body"]`);
		}
		args.push(op.needsKey ? "options: ClipperWriteOptions" : "options?: PosttuRequestOptions");
		return `(${args.join(", ")}) => Promise<PosttuPaths[${keyLit}]["response"]>`;
	}

	// Helper to emit runtime method implementation for an operation
	function buildMethodImpl(op) {
		const args = [];
		for (const paramName of op.pathParamNames) {
			args.push(paramName);
		}
		if (op.queryType) args.push("query");
		if (op.bodyType) args.push("body");
		args.push("options");

		const reqParts = [
			`method: ${JSON.stringify(op.method)}`,
			`path: ${JSON.stringify(op.path)}`,
		];
		if (op.pathParamNames.length > 0) {
			reqParts.push(`params: { ${op.pathParamNames.join(", ")} }`);
		}
		if (op.queryType) {
			reqParts.push("query");
		}
		if (op.bodyType) {
			reqParts.push(op.bodyRequired ? "body" : "body: body ?? {}");
		}
		reqParts.push("options");

		return `(${args.join(", ")}) => exec({ ${reqParts.join(", ")} })`;
	}

	const clipperResults = new Set(namespaces.clipper.map((op) => op.result));
	const clipperFields = Array.from(clipperResults, (name) => {
		if (!components[name]?.required?.length) throw new Error(`Missing Clipper response contract ${name}`);
		return `\t${name}: ${JSON.stringify(components[name].required)},`;
	});
	// Include only the public response contracts needed to check command receipts.
	const receipts = new Set(namespaces.clipper.filter((op) => op.needsKey).map((op) => op.result));
	const receiptSchemas = [...receipts].map((name) => {
		const schema = JSON.stringify(components[name], (key, value) =>
			key === "description" || key === "additionalProperties" ? undefined : value);
		return `\t${name}: ${schema},`;
	});
	const actions = components.ClipperGetOperationResult.properties.action.enum;
	const clipperPolicies = namespaces.clipper.map((op) => {
		if (!op.action || (op.needsKey && op.result === "ClipperGetOperationResult" && !actions.includes(op.action))) {
			throw new Error(`Clipper acknowledgement has no matching action for ${op.opKey}`);
		}
		const receipt = receipts.has(op.result) ? `, receipt: "${op.result}"` : "";
		return `\t${JSON.stringify(op.opKey)}: { action: "${op.action}", effect: "${op.effect}", required: clipperFields.${op.result}${receipt} },`;
	});

	// 3. Emit src/generated/namespaces.ts
	const nsLines = [
		"/* eslint-disable */",
		"// Auto-generated typed domain namespaces for the Posttu SDK.",
		"// Run `npm run generate` to regenerate.",
		"",
		"import type { PosttuHttpMethod, PosttuPaths } from \"./openapi\";",
		"",
		'import type { PosttuReceipt } from "../errors";',
		"",
		"export const platformWriteFields: Readonly<Record<string, readonly string[]>> = {",
		...Object.entries(platformWriteFields).map(([path, keys]) => `\t${JSON.stringify(path)}: ${JSON.stringify(keys)},`),
		"};",
		"",
		"const clipperFields = {",
		...clipperFields,
		"};",
		"",
		"export const clipperSchemas = {",
		...receiptSchemas,
		"};",
		'export type ClipperPolicy = { action: string; effect: "read" | "write" | "paid"; required: readonly string[]; receipt?: keyof typeof clipperSchemas };',
		"export const clipperPolicies: Readonly<Record<string, ClipperPolicy>> = {",
		...clipperPolicies,
		"};",
		"",
		"export interface ClipperWriteOptions extends PosttuRequestOptions {",
		"\t/** Unique key for a Clipper command. Persist it and reuse it only for an identical retry. */",
		"\tidempotencyKey: string;",
		"}",
		"",
		"export interface PosttuRequestOptions {",
		"\t/** Receives idempotency metadata separately from a successful payload. */",
		"\tonReceipt?: (receipt: PosttuReceipt) => void;",
		"\t/** Additional headers merged with the request headers. */",
		"\theaders?: Record<string, string>;",
		"\t/** Optional AbortSignal to cancel the request. */",
		"\tsignal?: AbortSignal;",
		"\t/** Per-request timeout override in milliseconds. */",
		"\ttimeoutMs?: number;",
		"\t/** Per-request retry limit. A positive override opts writes into replay. Use only for idempotent operations. */",
		"\tmaxRetries?: number;",
		"}",
		"",
		"export interface RawRequest {",
		"\tmethod: PosttuHttpMethod;",
		"\tpath: string;",
		"\tparams?: Record<string, string>;",
		"\tquery?: unknown;",
		"\tbody?: unknown;",
		"\toptions?: PosttuRequestOptions & { idempotencyKey?: string };",
		"}",
		"",
		"export type RawRequestExecutor = <TResponse>(request: RawRequest) => Promise<TResponse>;",
		"",
	];

	// Emit namespace interfaces
	for (const nsName of Object.keys(namespaces)) {
		const ifaceName = `${toPascalCase(nsName)}Namespace`;
		nsLines.push(`export interface ${ifaceName} {`);
		for (const op of namespaces[nsName]) {
			if (op.summary) {
				nsLines.push(`\t/** ${op.summary} (\`${op.opKey}\`) */`);
			}
			nsLines.push(`\t${op.methodName}: ${buildMethodTypeSig(op)};`);
		}
		nsLines.push("}");
		nsLines.push("");
	}

	// Emit scrape sub-namespace interfaces
	const sortedScrapePlats = Object.keys(scrapeSubNamespaces).sort();
	for (const plat of sortedScrapePlats) {
		const ifaceName = `Scrape${toPascalCase(plat)}Namespace`;
		nsLines.push(`export interface ${ifaceName} {`);
		for (const op of scrapeSubNamespaces[plat]) {
			if (op.summary) {
				nsLines.push(`\t/** ${op.summary} (\`${op.opKey}\`) */`);
			}
			nsLines.push(`\t${op.methodName}: ${buildMethodTypeSig(op)};`);
		}
		nsLines.push("}");
		nsLines.push("");
	}

	// Emit top-level ScrapeNamespace
	nsLines.push("export interface ScrapeNamespace {");
	for (const plat of sortedScrapePlats) {
		nsLines.push(`\t${plat}: Scrape${toPascalCase(plat)}Namespace;`);
	}
	for (const op of scrapeRootOps) {
		if (op.summary) {
			nsLines.push(`\t/** ${op.summary} (\`${op.opKey}\`) */`);
		}
		nsLines.push(`\t${op.methodName}: ${buildMethodTypeSig(op)};`);
	}
	nsLines.push("}");
	nsLines.push("");

	// Emit PosttuNamespaces aggregate interface
	nsLines.push("export interface PosttuNamespaces {");
	for (const nsName of Object.keys(namespaces)) {
		nsLines.push(`\t${nsName}: ${toPascalCase(nsName)}Namespace;`);
	}
	nsLines.push("\tscrape: ScrapeNamespace;");
	nsLines.push("}");
	nsLines.push("");

	// Emit runtime factory
	nsLines.push("export function createPosttuNamespaces(exec: RawRequestExecutor): PosttuNamespaces {");
	nsLines.push("\treturn {");
	for (const nsName of Object.keys(namespaces)) {
		nsLines.push(`\t\t${nsName}: {`);
		for (const op of namespaces[nsName]) {
			nsLines.push(`\t\t\t${op.methodName}: ${buildMethodImpl(op)},`);
		}
		nsLines.push("\t\t},");
	}

	nsLines.push("\t\tscrape: {");
	for (const plat of sortedScrapePlats) {
		nsLines.push(`\t\t\t${plat}: {`);
		for (const op of scrapeSubNamespaces[plat]) {
			nsLines.push(`\t\t\t\t${op.methodName}: ${buildMethodImpl(op)},`);
		}
		nsLines.push("\t\t\t},");
	}
	for (const op of scrapeRootOps) {
		nsLines.push(`\t\t\t${op.methodName}: ${buildMethodImpl(op)},`);
	}
	nsLines.push("\t\t},");
	nsLines.push("\t};");
	nsLines.push("}");
	nsLines.push("");

	const nsOutPath = path.join(GENERATED_DIR, "namespaces.ts");
	fs.writeFileSync(nsOutPath, nsLines.join("\n"), "utf8");

	console.log(
		`Generated ${sortedSchemaNames.length} schemas and ${operations.length} operations across ${Object.keys(paths).length} paths.`,
	);
	console.log(
		`Namespaces (${Object.keys(namespaces).length + 1}): ${[...Object.keys(namespaces), "scrape"].join(", ")}`,
	);
	console.log(
		`Scrape sub-namespaces (${sortedScrapePlats.length} + ${scrapeRootOps.length} root): ${sortedScrapePlats.join(", ")}`,
	);
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
