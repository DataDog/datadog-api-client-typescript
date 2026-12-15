import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByAutoResolveVersionAwareReason =
  | typeof AUTO_RESOLVE_VERSION_AWARE
  | UnparsedObject;
export const AUTO_RESOLVE_VERSION_AWARE = "AUTO_RESOLVE_VERSION_AWARE";
