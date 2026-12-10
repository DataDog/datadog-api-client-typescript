/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A scheduling-equivalent alternative instance type.
 */
export class ClusterAutoscalingRecommendationAlternateInstanceType {
  /**
   * The estimated hourly cost in US dollars.
   */
  "costPerHour": number;
  /**
   * The alternative cloud instance type.
   */
  "instanceType": string;
  /**
   * The performance-adjusted hourly cost in US dollars, when available.
   */
  "performanceAdjustedCostPerHour"?: number;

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
    costPerHour: {
      baseName: "cost_per_hour",
      type: "number",
      required: true,
      format: "double",
    },
    instanceType: {
      baseName: "instance_type",
      type: "string",
      required: true,
    },
    performanceAdjustedCostPerHour: {
      baseName: "performance_adjusted_cost_per_hour",
      type: "number",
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
    return ClusterAutoscalingRecommendationAlternateInstanceType.attributeTypeMap;
  }

  public constructor() {}
}
