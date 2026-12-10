/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkRunComparisonAttributes } from "./GpuBenchmarkRunComparisonAttributes";
import { GpuBenchmarkRunComparisonType } from "./GpuBenchmarkRunComparisonType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A run compared with another run. Its ID is the run's.
 */
export class GpuBenchmarkRunComparisonData {
  /**
   * A run compared with another run.
   */
  "attributes": GpuBenchmarkRunComparisonAttributes;
  /**
   * ID of the run.
   */
  "id": string;
  /**
   * Type of the GPU benchmark run comparison resource.
   */
  "type": GpuBenchmarkRunComparisonType;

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
      type: "GpuBenchmarkRunComparisonAttributes",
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
      type: "GpuBenchmarkRunComparisonType",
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
    return GpuBenchmarkRunComparisonData.attributeTypeMap;
  }

  public constructor() {}
}
