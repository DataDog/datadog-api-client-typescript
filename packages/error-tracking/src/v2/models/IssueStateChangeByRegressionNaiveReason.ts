import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByRegressionNaiveReason =
  | typeof REGRESSION_NAIVE
  | UnparsedObject;
export const REGRESSION_NAIVE = "REGRESSION_NAIVE";
