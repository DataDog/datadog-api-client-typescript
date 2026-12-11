import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Cost recommendations aggregate request resource type.
 */
export type RecommendationsAggregateRequestDataType =
  | typeof RECOMMENDATIONS_AGGREGATE_REQUEST
  | UnparsedObject;
export const RECOMMENDATIONS_AGGREGATE_REQUEST =
  "recommendations_aggregate_request";
