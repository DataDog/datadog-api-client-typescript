import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ClusterAutoscalingRecommendationData } from "./ClusterAutoscalingRecommendationData";
import { ClusterAutoscalingRecommendationsMeta } from "./ClusterAutoscalingRecommendationsMeta";

/**
 * The latest periodic cluster autoscaling recommendations.
 */
export class ClusterAutoscalingRecommendationsResponse {
  /**
   * One recommendation for each included node pool.
   */
  "data": Array<ClusterAutoscalingRecommendationData>;
  /**
   * Metadata shared by all recommendations in the response.
   */
  "meta"?: ClusterAutoscalingRecommendationsMeta;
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
    data: {
      baseName: "data",
      type: "Array<ClusterAutoscalingRecommendationData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "ClusterAutoscalingRecommendationsMeta",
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
    return ClusterAutoscalingRecommendationsResponse.attributeTypeMap;
  }

  public constructor() {}
}
