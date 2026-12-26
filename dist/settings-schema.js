import { arr, obj, str } from "@earendil-works/pi-schema";
/**
 * Widen a pi-schema schema to the host's structural JSON-Schema contract
 * (`SettingsJsonSchema = Readonly<Record<string, unknown>>`).
 *
 * The annotation is load-bearing for DECLARATION EMIT as well as for the host
 * contract: pi-schema brands its schemas with a private `STATIC` symbol, which
 * `tsc --declaration` cannot name in an exported const (TS4023). Naming the
 * type here gives the emitted .d.ts something it can write.
 */
function asJsonSchema(schema) {
    return schema;
}
export const KNOWLEDGE_USER_SCHEMA = (obj({
    researchTools: arr(str({ minLength: 1 }), {
        title: "Research tools",
        description: "Tool-name globs whose results count as research since the last review.",
        default: ["*/search*", "*/fetch*", "*/crawl*", "*/md", "web_search", "web_fetch"],
        "x-sigrun-apply": "live",
    }),
}, { open: true }));
