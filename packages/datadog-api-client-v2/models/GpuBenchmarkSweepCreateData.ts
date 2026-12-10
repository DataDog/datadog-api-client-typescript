/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepCreateAttributes } from "./GpuBenchmarkSweepCreateAttributes";
import { GpuBenchmarkSweepType } from "./GpuBenchmarkSweepType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A sweep to start.
 */
export class GpuBenchmarkSweepCreateData {
  /**
   * Attributes of a sweep to start. A search takes a range, a curve its levels.
   */
  "attributes": GpuBenchmarkSweepCreateAttributes;
  /**
   * Type of the GPU benchmark sweep resource.
   */
  "type": GpuBenchmarkSweepType;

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
      type: "GpuBenchmarkSweepCreateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "GpuBenchmarkSweepType",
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
    return GpuBenchmarkSweepCreateData.attributeTypeMap;
  }

  public constructor() {}
}
