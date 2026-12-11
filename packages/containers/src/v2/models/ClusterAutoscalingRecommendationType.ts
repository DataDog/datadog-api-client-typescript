import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The JSON:API resource type for a node pool recommendation.
 */
export type ClusterAutoscalingRecommendationType =
  | typeof RECOMMENDATION
  | UnparsedObject;
export const RECOMMENDATION = "recommendation";
