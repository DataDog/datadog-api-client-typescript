import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByPullRequestLinkReason =
  | typeof PULL_REQUEST_LINK
  | UnparsedObject;
export const PULL_REQUEST_LINK = "PULL_REQUEST_LINK";
