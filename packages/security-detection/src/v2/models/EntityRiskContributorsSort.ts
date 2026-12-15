import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Sort key for the returned contributors. Add a `-` prefix to sort in descending order.
 */
export type EntityRiskContributorsSort =
  | typeof SCORE_IMPACT_ASCENDING
  | typeof SCORE_IMPACT_DESCENDING
  | typeof LAST_SEEN_AT_ASCENDING
  | typeof LAST_SEEN_AT_DESCENDING
  | typeof SEVERITY_ASCENDING
  | typeof SEVERITY_DESCENDING
  | UnparsedObject;
export const SCORE_IMPACT_ASCENDING = "score_contribution.score_impact";
export const SCORE_IMPACT_DESCENDING = "-score_contribution.score_impact";
export const LAST_SEEN_AT_ASCENDING = "last_seen_at";
export const LAST_SEEN_AT_DESCENDING = "-last_seen_at";
export const SEVERITY_ASCENDING = "severity";
export const SEVERITY_DESCENDING = "-severity";
