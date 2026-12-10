/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkRunComparisonData } from "./GpuBenchmarkRunComparisonData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A GPU benchmark run compared with another run.
 */
export class GpuBenchmarkRunComparisonResponse {
  /**
   * A run compared with another run. Its ID is the run's.
   */
  "data": GpuBenchmarkRunComparisonData;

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
      type: "GpuBenchmarkRunComparisonData",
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
    return GpuBenchmarkRunComparisonResponse.attributeTypeMap;
  }

  public constructor() {}
}
