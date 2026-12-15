import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * What happened to the pull request.
 */
export type IssueStateChangePullRequestEvent =
  | typeof LINKED
  | typeof UNLINKED
  | typeof MERGED
  | typeof CLOSED
  | typeof REOPENED
  | UnparsedObject;
export const LINKED = "linked";
export const UNLINKED = "unlinked";
export const MERGED = "merged";
export const CLOSED = "closed";
export const REOPENED = "reopened";
