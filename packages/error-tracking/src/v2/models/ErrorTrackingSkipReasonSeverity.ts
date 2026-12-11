import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Whether the skip reason indicates a problem to fix or expected behavior.
 */
export type ErrorTrackingSkipReasonSeverity =
  | typeof NEEDS_ATTENTION
  | typeof BY_DESIGN
  | UnparsedObject;
export const NEEDS_ATTENTION = "needs_attention";
export const BY_DESIGN = "by_design";
