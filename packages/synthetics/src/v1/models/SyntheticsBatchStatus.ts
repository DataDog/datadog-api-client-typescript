import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Status of a CI batch or an individual run. A batch status is `in_progress`,
 * `passed`, or `failed`. An individual run status can also be `skipped`.
 */
export type SyntheticsBatchStatus =
  | typeof PASSED
  | typeof SKIPPED
  | typeof FAILED
  | typeof IN_PROGRESS
  | UnparsedObject;
export const PASSED = "passed";
export const SKIPPED = "skipped";
export const FAILED = "failed";
export const IN_PROGRESS = "in_progress";
