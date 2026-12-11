import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByAssignmentReason =
  | typeof ASSIGNMENT
  | UnparsedObject;
export const ASSIGNMENT = "ASSIGNMENT";
