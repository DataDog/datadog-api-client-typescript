/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepComparisonStep } from "./GpuBenchmarkSweepComparisonStep";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A sweep compared step by step, matching steps by concurrency.
 */
export class GpuBenchmarkSweepComparisonAttributes {
  /**
   * One comparison per completed step that has a run to compare with.
   */
  "steps": Array<GpuBenchmarkSweepComparisonStep>;
  /**
   * The sweep compared with, when one was requested.
   */
  "withSweepId"?: string;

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
    steps: {
      baseName: "steps",
      type: "Array<GpuBenchmarkSweepComparisonStep>",
      required: true,
    },
    withSweepId: {
      baseName: "with_sweep_id",
      type: "string",
      format: "uuid",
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
    return GpuBenchmarkSweepComparisonAttributes.attributeTypeMap;
  }

  public constructor() {}
}
