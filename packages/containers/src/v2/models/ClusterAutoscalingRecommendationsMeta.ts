import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ClusterAutoscalingRecommendationTotals } from "./ClusterAutoscalingRecommendationTotals";

/**
 * Metadata shared by all recommendations in the response.
 */
export class ClusterAutoscalingRecommendationsMeta {
  /**
   * The time at which the recommendations were generated.
   */
  "generatedAt": Date;
  /**
   * An opaque UUID identifying the recommendation run.
   */
  "recommendationVersion": string;
  /**
   * If `true`, the latest run failed and the response contains the most recent successful recommendations.
   */
  "stale": boolean;
  /**
   * Hourly cost totals across all returned node pools.
   */
  "totals": ClusterAutoscalingRecommendationTotals;
  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };
  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    generatedAt: {
      baseName: "generated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    recommendationVersion: {
      baseName: "recommendation_version",
      type: "string",
      required: true,
      format: "uuid",
    },
    stale: {
      baseName: "stale",
      type: "boolean",
      required: true,
    },
    totals: {
      baseName: "totals",
      type: "ClusterAutoscalingRecommendationTotals",
      required: true,
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ClusterAutoscalingRecommendationsMeta.attributeTypeMap;
  }

  public constructor() {}
}
