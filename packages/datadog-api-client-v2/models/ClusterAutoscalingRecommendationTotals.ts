/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Hourly cost totals across all returned node pools.
 */
export class ClusterAutoscalingRecommendationTotals {
  /**
   * Estimated hourly cost of the current configuration in US dollars.
   */
  "currentCostPerHour": number;
  /**
   * Estimated hourly cost of the recommended configuration in US dollars.
   */
  "recommendedCostPerHour": number;
  /**
   * Estimated hourly savings in US dollars.
   */
  "savingsPerHour": number;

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
    currentCostPerHour: {
      baseName: "current_cost_per_hour",
      type: "number",
      required: true,
      format: "double",
    },
    recommendedCostPerHour: {
      baseName: "recommended_cost_per_hour",
      type: "number",
      required: true,
      format: "double",
    },
    savingsPerHour: {
      baseName: "savings_per_hour",
      type: "number",
      required: true,
      format: "double",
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
    return ClusterAutoscalingRecommendationTotals.attributeTypeMap;
  }

  public constructor() {}
}
