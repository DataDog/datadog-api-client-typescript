/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkCreateAttributes } from "./GpuBenchmarkCreateAttributes";
import { GpuBenchmarkType } from "./GpuBenchmarkType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A GPU benchmark to create.
 */
export class GpuBenchmarkCreateData {
  /**
   * Attributes of a GPU benchmark to create.
   */
  "attributes": GpuBenchmarkCreateAttributes;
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
      type: "GpuBenchmarkCreateAttributes",
      required: true,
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
    return GpuBenchmarkCreateData.attributeTypeMap;
  }

  public constructor() {}
}
