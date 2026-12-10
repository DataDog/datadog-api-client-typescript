/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepKind } from "./GpuBenchmarkSweepKind";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a sweep to start. A search takes a range, a curve its levels.
 */
export class GpuBenchmarkSweepCreateAttributes {
  /**
   * Concurrency levels, ascending and without repeats.
   */
  "concurrencyLevels"?: Array<Int64>;
  /**
   * Share of requests within the targets a step needs to pass: greater than 0 and at most 1.
   */
  "goodputThreshold"?: number;
  /**
   * Kind of sweep. `search` finds the highest concurrency whose share of requests within the targets reaches `goodput_threshold`, and needs targets; `curve` runs every concurrency in `concurrency_levels`.
   */
  "kind": GpuBenchmarkSweepKind;
  /**
   * Highest concurrency of a search, at least `min_concurrency`.
   */
  "maxConcurrency"?: Int64;
  /**
   * Lowest concurrency of a search.
   */
  "minConcurrency"?: Int64;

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
    concurrencyLevels: {
      baseName: "concurrency_levels",
      type: "Array<number>",
      format: "int64",
    },
    goodputThreshold: {
      baseName: "goodput_threshold",
      type: "number",
      format: "double",
    },
    kind: {
      baseName: "kind",
      type: "GpuBenchmarkSweepKind",
      required: true,
    },
    maxConcurrency: {
      baseName: "max_concurrency",
      type: "number",
      format: "int64",
    },
    minConcurrency: {
      baseName: "min_concurrency",
      type: "number",
      format: "int64",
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
    return GpuBenchmarkSweepCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
