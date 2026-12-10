/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkSweepKind } from "./GpuBenchmarkSweepKind";
import { GpuBenchmarkSweepResult } from "./GpuBenchmarkSweepResult";
import { GpuBenchmarkSweepStatus } from "./GpuBenchmarkSweepStatus";
import { GpuBenchmarkSweepStep } from "./GpuBenchmarkSweepStep";
import { GpuBenchmarkTargets } from "./GpuBenchmarkTargets";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a load sweep. The targets are the benchmark's when the sweep started.
 */
export class GpuBenchmarkSweepAttributes {
  /**
   * ID of the benchmark.
   */
  "benchmarkId": string;
  /**
   * When a cancel of the sweep was requested.
   */
  "cancelRequestedAt"?: Date;
  /**
   * Concurrency levels, ascending and without repeats.
   */
  "concurrencyLevels"?: Array<Int64>;
  /**
   * When the sweep started.
   */
  "createdAt": Date;
  /**
   * UUID of the user who started the sweep.
   */
  "createdBy": string;
  /**
   * Version of the benchmark's run definition the sweep used.
   */
  "definitionVersion": Int64;
  /**
   * When the sweep reached a final status.
   */
  "finishedAt"?: Date;
  /**
   * Share of requests within the targets a step needs to pass.
   */
  "goodputThreshold": number;
  /**
   * Kind of sweep. `search` finds the highest concurrency whose share of requests within the targets reaches `goodput_threshold`, and needs targets; `curve` runs every concurrency in `concurrency_levels`.
   */
  "kind": GpuBenchmarkSweepKind;
  /**
   * Highest concurrency of a search.
   */
  "maxConcurrency"?: Int64;
  /**
   * Lowest concurrency of a search.
   */
  "minConcurrency"?: Int64;
  /**
   * Why the sweep failed.
   */
  "reason"?: string;
  /**
   * The highest concurrency within the targets.
   */
  "result"?: GpuBenchmarkSweepResult;
  /**
   * Status of a sweep.
   */
  "status": GpuBenchmarkSweepStatus;
  /**
   * Steps of the sweep. Only returned when getting a single sweep.
   */
  "steps"?: Array<GpuBenchmarkSweepStep>;
  /**
   * Latency targets. A request within all of them counts as a good request. Zero or omitted means no target.
   */
  "targets"?: GpuBenchmarkTargets;
  /**
   * Last update time.
   */
  "updatedAt": Date;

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
    benchmarkId: {
      baseName: "benchmark_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    cancelRequestedAt: {
      baseName: "cancel_requested_at",
      type: "Date",
      format: "date-time",
    },
    concurrencyLevels: {
      baseName: "concurrency_levels",
      type: "Array<number>",
      format: "int64",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
      required: true,
    },
    definitionVersion: {
      baseName: "definition_version",
      type: "number",
      required: true,
      format: "int64",
    },
    finishedAt: {
      baseName: "finished_at",
      type: "Date",
      format: "date-time",
    },
    goodputThreshold: {
      baseName: "goodput_threshold",
      type: "number",
      required: true,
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
    reason: {
      baseName: "reason",
      type: "string",
    },
    result: {
      baseName: "result",
      type: "GpuBenchmarkSweepResult",
    },
    status: {
      baseName: "status",
      type: "GpuBenchmarkSweepStatus",
      required: true,
    },
    steps: {
      baseName: "steps",
      type: "Array<GpuBenchmarkSweepStep>",
    },
    targets: {
      baseName: "targets",
      type: "GpuBenchmarkTargets",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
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
    return GpuBenchmarkSweepAttributes.attributeTypeMap;
  }

  public constructor() {}
}
