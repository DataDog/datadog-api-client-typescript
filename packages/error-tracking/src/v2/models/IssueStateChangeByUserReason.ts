import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByUserReason = typeof USER | UnparsedObject;
export const USER = "USER";
