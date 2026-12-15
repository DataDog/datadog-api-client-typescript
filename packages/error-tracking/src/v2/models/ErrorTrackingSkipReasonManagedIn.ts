import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Error Tracking settings page where you manage the skip reason.
 */
export type ErrorTrackingSkipReasonManagedIn =
  | typeof RULES
  | typeof RATE_LIMITS
  | UnparsedObject;
export const RULES = "rules";
export const RATE_LIMITS = "rate_limits";
