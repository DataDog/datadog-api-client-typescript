/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepResultKind } from "./GpuBenchmarkSweepResultKind";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The highest concurrency within the targets.
 */
export class GpuBenchmarkSweepResult {
  /**
   * The highest concurrency within the targets. Omitted when the kind is `none`.
   */
  "concurrency"?: Int64;
  /**
   * Outcome of a sweep: `found` (a level above the result failed), `reached_max` (the highest level tried passed, so the result is a lower bound) or `none` (even the lowest level failed).
   */
  "kind": GpuBenchmarkSweepResultKind;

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
    concurrency: {
      baseName: "concurrency",
      type: "number",
      format: "int64",
    },
    kind: {
      baseName: "kind",
      type: "GpuBenchmarkSweepResultKind",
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
    return GpuBenchmarkSweepResult.attributeTypeMap;
  }

  public constructor() {}
}
