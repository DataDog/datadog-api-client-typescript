/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Cost, utilization, and capacity values for a node pool configuration.
 */
export class ClusterAutoscalingRecommendationResources {
  /**
   * Estimated hourly cost in US dollars.
   */
  "costPerHour": number;
  /**
   * Total CPU capacity in millicores.
   */
  "cpuMillicores": Int64;
  /**
   * CPU utilization as a fraction between 0 and 1.
   */
  "cpuUsagePercent": number;
  /**
   * Estimated hourly cost of idle capacity in US dollars.
   */
  "idleCostPerHour": number;
  /**
   * Total memory capacity in bytes.
   */
  "memoryBytes": Int64;
  /**
   * Memory utilization as a fraction between 0 and 1.
   */
  "memoryUsagePercent": number;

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
    cpuMillicores: {
      baseName: "cpu_millicores",
      type: "number",
      required: true,
      format: "int64",
    },
    cpuUsagePercent: {
      baseName: "cpu_usage_percent",
      type: "number",
      required: true,
      format: "double",
    },
    idleCostPerHour: {
      baseName: "idle_cost_per_hour",
      type: "number",
      required: true,
      format: "double",
    },
    memoryBytes: {
      baseName: "memory_bytes",
      type: "number",
      required: true,
      format: "int64",
    },
    memoryUsagePercent: {
      baseName: "memory_usage_percent",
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
    return ClusterAutoscalingRecommendationResources.attributeTypeMap;
  }

  public constructor() {}
}
