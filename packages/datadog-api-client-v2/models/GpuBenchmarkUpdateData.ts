/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkType } from "./GpuBenchmarkType";
import { GpuBenchmarkUpdateAttributes } from "./GpuBenchmarkUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Changes to a GPU benchmark.
 */
export class GpuBenchmarkUpdateData {
  /**
   * Changes to a GPU benchmark. Omitted fields are left unchanged; `targets: {}` clears the targets, `deployment: {}` removes the link to a deployment, `tags: []` removes the tags and `gpu: {}` clears the declared GPUs.
   */
  "attributes": GpuBenchmarkUpdateAttributes;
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
      type: "GpuBenchmarkUpdateAttributes",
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
    return GpuBenchmarkUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
