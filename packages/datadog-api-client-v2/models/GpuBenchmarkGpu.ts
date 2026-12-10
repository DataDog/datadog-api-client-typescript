/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The GPUs behind the endpoint, as the benchmark declares them, for endpoints whose
 * deployment configuration GPU Monitoring can't read, such as a hosted API. Sweep steps
 * count GPUs from `count` when a run has no captured configuration, and runs are tagged
 * `gpu_type` with `type`. Not part of the run definition. On update, it replaces the
 * declared GPUs as a whole, and `{}` clears them.
 */
export class GpuBenchmarkGpu {
  /**
   * Number of GPUs that serve the endpoint.
   */
  "count"?: Int64;
  /**
   * Price of one GPU per hour, in US dollars.
   */
  "hourPriceUsd"?: number;
  /**
   * The GPU model.
   */
  "type"?: string;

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
      format: "int64",
    },
    hourPriceUsd: {
      baseName: "hour_price_usd",
      type: "number",
      format: "double",
    },
    type: {
      baseName: "type",
      type: "string",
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
    return GpuBenchmarkGpu.attributeTypeMap;
  }

  public constructor() {}
}
