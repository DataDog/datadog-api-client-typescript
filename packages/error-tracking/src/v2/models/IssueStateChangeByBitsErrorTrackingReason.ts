import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByBitsErrorTrackingReason =
  | typeof BITS_ERROR_TRACKING
  | UnparsedObject;
export const BITS_ERROR_TRACKING = "BITS_ERROR_TRACKING";
