/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ClusterAutoscalingRecommendationData } from "./ClusterAutoscalingRecommendationData";
import { ClusterAutoscalingRecommendationsMeta } from "./ClusterAutoscalingRecommendationsMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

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
