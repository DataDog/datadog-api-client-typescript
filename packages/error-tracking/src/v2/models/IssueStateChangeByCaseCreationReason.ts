import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByCaseCreationReason =
  | typeof CASE_CREATION
  | UnparsedObject;
export const CASE_CREATION = "CASE_CREATION";
