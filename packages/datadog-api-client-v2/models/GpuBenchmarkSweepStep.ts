/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkCost } from "./GpuBenchmarkCost";
import { GpuBenchmarkRunStatus } from "./GpuBenchmarkRunStatus";
import { GpuBenchmarkRunSummary } from "./GpuBenchmarkRunSummary";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * One run of a sweep.
 */
export class GpuBenchmarkSweepStep {
  /**
   * Concurrency of the step.
   */
  "concurrency": Int64;
  /**
   * Estimated cost of the GPUs serving the run, at the run's load: every GPU of the
   * deployment as the run started (or else the benchmark's declared GPUs) counts for the
   * whole time, and input tokens, CPU, networking, storage and idle time are left out. Set
   * only when every GPU has a price: the benchmark's `gpu.hour_price_usd`, a Cloud Cost
   * Management catalog price, or a list price. Computed when the run is read, so price updates
   * apply to past runs.
   */
  "cost"?: GpuBenchmarkCost;
  /**
   * Number of GPUs of the deployment when the run started, from its configuration, or else from the benchmark's declared `gpu.count` when the run has no captured configuration.
   */
  "gpuCount"?: Int64;
  /**
   * Whether the step met the targets. Omitted until the run has a result, and on a sweep without targets.
   */
  "passed"?: boolean;
  /**
   * ID of the step's run.
   */
  "runId": string;
  /**
   * Status of a run. `queued`, `applying`, `running` and `collecting` are in progress; `completed`, `cancelled`, `failed`, `invalid` and `timeout` are final.
   */
  "status": GpuBenchmarkRunStatus;
  /**
   * Results of a run, once recorded: latencies in milliseconds, throughput per second.
   */
  "summary"?: GpuBenchmarkRunSummary;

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
      required: true,
      format: "int64",
    },
    cost: {
      baseName: "cost",
      type: "GpuBenchmarkCost",
    },
    gpuCount: {
      baseName: "gpu_count",
      type: "number",
      format: "int64",
    },
    passed: {
      baseName: "passed",
      type: "boolean",
    },
    runId: {
      baseName: "run_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    status: {
      baseName: "status",
      type: "GpuBenchmarkRunStatus",
      required: true,
    },
    summary: {
      baseName: "summary",
      type: "GpuBenchmarkRunSummary",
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
    return GpuBenchmarkSweepStep.attributeTypeMap;
  }

  public constructor() {}
}
