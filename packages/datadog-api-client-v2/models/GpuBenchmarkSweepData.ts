/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepAttributes } from "./GpuBenchmarkSweepAttributes";
import { GpuBenchmarkSweepType } from "./GpuBenchmarkSweepType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A load sweep: runs of a benchmark at several concurrency levels, one after another.
 */
export class GpuBenchmarkSweepData {
  /**
   * Attributes of a load sweep. The targets are the benchmark's when the sweep started.
   */
  "attributes": GpuBenchmarkSweepAttributes;
  /**
   * ID of the sweep.
   */
  "id": string;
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
      type: "GpuBenchmarkSweepAttributes",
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
    return GpuBenchmarkSweepData.attributeTypeMap;
  }

  public constructor() {}
}
