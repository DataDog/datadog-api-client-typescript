import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByUnknownReason = typeof UNKNOWN | UnparsedObject;
export const UNKNOWN = "UNKNOWN";
