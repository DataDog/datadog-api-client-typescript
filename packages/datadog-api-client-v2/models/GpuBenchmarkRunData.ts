/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkRunAttributes } from "./GpuBenchmarkRunAttributes";
import { GpuBenchmarkRunType } from "./GpuBenchmarkRunType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A run of a GPU benchmark.
 */
export class GpuBenchmarkRunData {
  /**
   * Attributes of a GPU benchmark run. The endpoint, location, workload, deployment, tags and GPUs are the benchmark's when the run started.
   */
  "attributes": GpuBenchmarkRunAttributes;
  /**
   * ID of the run.
   */
  "id": string;
  /**
   * Type of the GPU benchmark run resource.
   */
  "type": GpuBenchmarkRunType;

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
      type: "GpuBenchmarkRunAttributes",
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
      type: "GpuBenchmarkRunType",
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
    return GpuBenchmarkRunData.attributeTypeMap;
  }

  public constructor() {}
}
