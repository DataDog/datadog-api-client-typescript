import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByIssueWatchReason =
  | typeof ISSUE_WATCH
  | UnparsedObject;
export const ISSUE_WATCH = "ISSUE_WATCH";
