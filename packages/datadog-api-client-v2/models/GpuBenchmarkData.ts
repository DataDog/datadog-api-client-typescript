/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkAttributes } from "./GpuBenchmarkAttributes";
import { GpuBenchmarkType } from "./GpuBenchmarkType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A GPU inference benchmark: an endpoint, where runs execute, and the traffic they send.
 */
export class GpuBenchmarkData {
  /**
   * Attributes of a GPU benchmark.
   */
  "attributes": GpuBenchmarkAttributes;
  /**
   * ID of the benchmark.
   */
  "id": string;
  /**
   * Type of the GPU benchmark resource.
   */
  "type": GpuBenchmarkType;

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
      type: "GpuBenchmarkAttributes",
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
      type: "GpuBenchmarkType",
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
    return GpuBenchmarkData.attributeTypeMap;
  }

  public constructor() {}
}
