/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * One role's GPUs and their price.
 */
export class GpuBenchmarkCostGpus {
  /**
   * Number of GPUs.
   */
  "count": Int64;
  /**
   * Cloud instance type that Cloud Cost Management's catalog priced. Unset for other prices.
   */
  "instanceType"?: string;
  /**
   * GPU model. Unset when nothing names it.
   */
  "model"?: string;
  /**
   * Cloud region that Cloud Cost Management's catalog priced the instance in. Unset for other prices.
   */
  "region"?: string;
  /**
   * Role of the workers. Unset for the GPUs the benchmark declares.
   */
  "role"?: string;
  /**
   * Price of one GPU per hour, in US dollars.
   */
  "usdPerGpuHour": number;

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
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
    },
    instanceType: {
      baseName: "instance_type",
      type: "string",
    },
    model: {
      baseName: "model",
      type: "string",
    },
    region: {
      baseName: "region",
      type: "string",
    },
    role: {
      baseName: "role",
      type: "string",
    },
    usdPerGpuHour: {
      baseName: "usd_per_gpu_hour",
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
    return GpuBenchmarkCostGpus.attributeTypeMap;
  }

  public constructor() {}
}
