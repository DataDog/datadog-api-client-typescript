/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Percentiles, mean and standard deviation of a latency over the successful requests, in milliseconds.
 */
export class GpuBenchmarkLatencyStats {
  /**
   * Mean.
   */
  "mean"?: number;
  /**
   * Median.
   */
  "p50"?: number;
  /**
   * 90th percentile.
   */
  "p90"?: number;
  /**
   * 99th percentile.
   */
  "p99"?: number;
  /**
   * Standard deviation.
   */
  "std"?: number;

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
    mean: {
      baseName: "mean",
      type: "number",
      format: "double",
    },
    p50: {
      baseName: "p50",
      type: "number",
      format: "double",
    },
    p90: {
      baseName: "p90",
      type: "number",
      format: "double",
    },
    p99: {
      baseName: "p99",
      type: "number",
      format: "double",
    },
    std: {
      baseName: "std",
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
    return GpuBenchmarkLatencyStats.attributeTypeMap;
  }

  public constructor() {}
}
