import { arr, obj, str, type Static } from "@earendil-works/pi-schema";

/**
 * Widen a pi-schema schema to the host's structural JSON-Schema contract
 * (`SettingsJsonSchema = Readonly<Record<string, unknown>>`).
 *
 * The annotation is load-bearing for DECLARATION EMIT as well as for the host
 * contract: pi-schema brands its schemas with a private `STATIC` symbol, which
 * `tsc --declaration` cannot name in an exported const (TS4023). Naming the
 * type here gives the emitted .d.ts something it can write.
 */
function asJsonSchema<T extends object>(schema: T): T & Readonly<Record<string, unknown>> {
	return schema as T & Readonly<Record<string, unknown>>;
}

/**
 * The host contract for an exported schema.
 *
 * `tsc --declaration` cannot name pi-schema's private `STATIC` brand on an
 * exported const (TS4023), and annotating the const itself would erase the
 * schema's `Static` type at every use. So the const keeps its inferred type and
 * the emitted .d.ts names THIS alias instead.
 */
export type SettingsJsonSchema = Readonly<Record<string, unknown>>;

/**
 * The `x-sigrun-*` keywords are sigrun's own settings contract: the settings
 * form reads them, and pi-schema's `Annotations` type names none of them.
 * Merging them into that interface widens what every builder accepts, so the
 * schema below reads exactly as its JSON does — no cast, and `Static<...>`
 * keeps describing the settings object.
 */
declare module "@earendil-works/pi-schema" {
	interface Annotations<T = unknown> {
		"x-sigrun-apply"?: "live" | "restart";
		"x-sigrun-summary"?: readonly string[];
		"x-sigrun-key"?: string;
		"x-sigrun-env"?: string;
		"x-sigrun-overridable"?: boolean;
		"x-sigrun-model"?: string;
		"x-sigrun-inherit"?: boolean;
	}
}

export const KNOWLEDGE_USER_SCHEMA = (obj({
	researchTools: arr(str({ minLength: 1 }), {
		title: "Research tools",
		description: "Tool-name globs whose results count as research since the last review.",
		default: ["*/search*", "*/fetch*", "*/crawl*", "*/md", "web_search", "web_fetch"],
		"x-sigrun-apply": "live",
	}),
}, { open: true }));

export type KnowledgeSettings = Record<string, never>;
export type KnowledgeUserSettings = Static<typeof KNOWLEDGE_USER_SCHEMA>;
