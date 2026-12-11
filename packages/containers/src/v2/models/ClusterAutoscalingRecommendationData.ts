import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ClusterAutoscalingRecommendationAttributes } from "./ClusterAutoscalingRecommendationAttributes";
import { ClusterAutoscalingRecommendationType } from "./ClusterAutoscalingRecommendationType";

/**
 * A cluster autoscaling recommendation for one node pool.
 */
export class ClusterAutoscalingRecommendationData {
  /**
   * The recommended and current capacity for one node pool.
   */
  "attributes": ClusterAutoscalingRecommendationAttributes;
  /**
   * A composite identifier derived from the cluster ID and node pool name.
   */
  "id": string;
  /**
   * The JSON:API resource type for a node pool recommendation.
   */
  "type": ClusterAutoscalingRecommendationType;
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
    attributes: {
      baseName: "attributes",
      type: "ClusterAutoscalingRecommendationAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ClusterAutoscalingRecommendationType",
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
    return ClusterAutoscalingRecommendationData.attributeTypeMap;
  }

  public constructor() {}
}
