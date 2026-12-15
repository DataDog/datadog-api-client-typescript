import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Type of the skip reason resource.
 */
export type ErrorTrackingSkipReasonType =
  | typeof ERROR_TRACKING_SKIP_REASON
  | UnparsedObject;
export const ERROR_TRACKING_SKIP_REASON = "error_tracking_skip_reason";
