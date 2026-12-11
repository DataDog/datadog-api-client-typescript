import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByRegressionVersionAwareReason =
  | typeof REGRESSION_VERSION_AWARE
  | UnparsedObject;
export const REGRESSION_VERSION_AWARE = "REGRESSION_VERSION_AWARE";
