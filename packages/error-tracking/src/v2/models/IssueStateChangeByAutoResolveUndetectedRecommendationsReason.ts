import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the issue state changed.
 */
export type IssueStateChangeByAutoResolveUndetectedRecommendationsReason =
  | typeof AUTO_RESOLVE_UNDETECTED_RECOMMENDATIONS
  | UnparsedObject;
export const AUTO_RESOLVE_UNDETECTED_RECOMMENDATIONS =
  "AUTO_RESOLVE_UNDETECTED_RECOMMENDATIONS";
