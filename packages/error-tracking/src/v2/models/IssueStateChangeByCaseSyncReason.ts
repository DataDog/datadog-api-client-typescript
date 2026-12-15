import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByCaseSyncReason =
  | typeof CASE_SYNC
  | UnparsedObject;
export const CASE_SYNC = "CASE_SYNC";
