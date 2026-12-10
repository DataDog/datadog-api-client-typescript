/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepData } from "./GpuBenchmarkSweepData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A GPU benchmark sweep.
 */
export class GpuBenchmarkSweepResponse {
  /**
   * A load sweep: runs of a benchmark at several concurrency levels, one after another.
   */
  "data": GpuBenchmarkSweepData;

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
      type: "GpuBenchmarkSweepData",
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
    return GpuBenchmarkSweepResponse.attributeTypeMap;
  }

  public constructor() {}
}
