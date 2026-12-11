import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Cost recommendations aggregate resource type.
 */
export type RecommendationsAggregateResponseDataType =
  | typeof RECOMMENDATIONS_AGGREGATE
  | UnparsedObject;
export const RECOMMENDATIONS_AGGREGATE = "recommendations_aggregate";
