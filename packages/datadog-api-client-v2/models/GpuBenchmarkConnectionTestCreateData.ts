/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkConnectionTestCreateAttributes } from "./GpuBenchmarkConnectionTestCreateAttributes";
import { GpuBenchmarkConnectionTestType } from "./GpuBenchmarkConnectionTestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A connection test to run.
 */
export class GpuBenchmarkConnectionTestCreateData {
  /**
   * The endpoint to test, as a benchmark would define it. The benchmark need not exist.
   */
  "attributes": GpuBenchmarkConnectionTestCreateAttributes;
  /**
   * Type of the GPU benchmark connection test resource.
   */
  "type": GpuBenchmarkConnectionTestType;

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
      type: "GpuBenchmarkConnectionTestCreateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "GpuBenchmarkConnectionTestType",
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
    return GpuBenchmarkConnectionTestCreateData.attributeTypeMap;
  }

  public constructor() {}
}
