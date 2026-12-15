import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of the postmortem cell's content.
 */
export type PostmortemCellDefinitionType = typeof MARKDOWN | UnparsedObject;
export const MARKDOWN = "markdown";
