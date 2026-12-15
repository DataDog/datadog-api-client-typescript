import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByAutoResolveNaiveReason =
  | typeof AUTO_RESOLVE_NAIVE
  | UnparsedObject;
export const AUTO_RESOLVE_NAIVE = "AUTO_RESOLVE_NAIVE";
