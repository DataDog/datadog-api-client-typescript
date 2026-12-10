/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepComparisonAttributes } from "./GpuBenchmarkSweepComparisonAttributes";
import { GpuBenchmarkSweepComparisonType } from "./GpuBenchmarkSweepComparisonType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A sweep compared step by step. Its ID is the sweep's.
 */
export class GpuBenchmarkSweepComparisonData {
  /**
   * A sweep compared step by step, matching steps by concurrency.
   */
  "attributes": GpuBenchmarkSweepComparisonAttributes;
  /**
   * ID of the sweep.
   */
  "id": string;
  /**
   * Type of the GPU benchmark sweep comparison resource.
   */
  "type": GpuBenchmarkSweepComparisonType;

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
      type: "GpuBenchmarkSweepComparisonAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "GpuBenchmarkSweepComparisonType",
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
    return GpuBenchmarkSweepComparisonData.attributeTypeMap;
  }

  public constructor() {}
}
