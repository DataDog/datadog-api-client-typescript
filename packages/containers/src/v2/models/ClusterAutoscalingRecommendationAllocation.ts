import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ClusterAutoscalingRecommendationAlternateInstanceType } from "./ClusterAutoscalingRecommendationAlternateInstanceType";

/**
 * An instance type allocation in a recommendation.
 */
export class ClusterAutoscalingRecommendationAllocation {
  /**
   * Scheduling-equivalent alternative instance types.
   */
  "alternateInstanceTypes"?: Array<ClusterAutoscalingRecommendationAlternateInstanceType>;
  /**
   * The instance purchasing model.
   */
  "capacityType": string;
  /**
   * The estimated hourly cost of this allocation in US dollars.
   */
  "costPerHour": number;
  /**
   * The cloud instance type.
   */
  "instanceType": string;
  /**
   * The number of nodes of this instance type.
   */
  "nodeCount": number;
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
    alternateInstanceTypes: {
      baseName: "alternate_instance_types",
      type: "Array<ClusterAutoscalingRecommendationAlternateInstanceType>",
    },
    capacityType: {
      baseName: "capacity_type",
      type: "string",
      required: true,
    },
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
    nodeCount: {
      baseName: "node_count",
      type: "number",
      required: true,
      format: "int64",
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
    return ClusterAutoscalingRecommendationAllocation.attributeTypeMap;
  }

  public constructor() {}
}
