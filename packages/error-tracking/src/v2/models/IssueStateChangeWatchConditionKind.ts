import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Kind of the watch condition that was met.
 */
export type IssueStateChangeWatchConditionKind =
  | typeof OCCURRENCES
  | typeof CARDINALITY
  | typeof ELAPSED_TIME
  | UnparsedObject;
export const OCCURRENCES = "OCCURRENCES";
export const CARDINALITY = "CARDINALITY";
export const ELAPSED_TIME = "ELAPSED_TIME";
