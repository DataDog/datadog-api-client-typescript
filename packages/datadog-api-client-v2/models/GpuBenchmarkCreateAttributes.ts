/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDeployment } from "./GpuBenchmarkDeployment";
import { GpuBenchmarkEndpointInput } from "./GpuBenchmarkEndpointInput";
import { GpuBenchmarkGpu } from "./GpuBenchmarkGpu";
import { GpuBenchmarkLocation } from "./GpuBenchmarkLocation";
import { GpuBenchmarkScheduleInput } from "./GpuBenchmarkScheduleInput";
import { GpuBenchmarkTargets } from "./GpuBenchmarkTargets";
import { GpuBenchmarkWorkload } from "./GpuBenchmarkWorkload";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a GPU benchmark to create.
 */
export class GpuBenchmarkCreateAttributes {
  /**
   * The model deployment behind the endpoint, as GPU Monitoring identifies it. Runs record it, so runs of different benchmarks can be compared by deployment. Not part of the run definition.
   */
  "deployment"?: GpuBenchmarkDeployment;
  /**
   * The OpenAI-compatible chat completions endpoint to benchmark.
   */
  "endpoint": GpuBenchmarkEndpointInput;
  /**
   * The GPUs behind the endpoint, as the benchmark declares them, for endpoints whose
   * deployment configuration GPU Monitoring can't read, such as a hosted API. Sweep steps
   * count GPUs from `count` when a run has no captured configuration, and runs are tagged
   * `gpu_type` with `type`. Not part of the run definition. On update, it replaces the
   * declared GPUs as a whole, and `{}` clears them.
   */
  "gpu"?: GpuBenchmarkGpu;
  /**
   * Where runs execute. Part of the run definition.
   */
  "location"?: GpuBenchmarkLocation;
  /**
   * A run that lasts longer is stopped: 60 to 86400 seconds (24 hours), or for a scenario, at least its duration plus 3600 seconds of setup. Defaults to 600, or to a scenario's minimum.
   */
  "maxDurationSeconds"?: Int64;
  /**
   * Name of the benchmark.
   */
  "name": string;
  /**
   * Sets the benchmark's schedule, as the caller. On update, it replaces the schedule as a
   * whole, and `{}` removes it.
   */
  "schedule"?: GpuBenchmarkScheduleInput;
  /**
   * Tags added to the metrics of the benchmark's runs: at most 20 `key:value` tags, of at
   * most 200 characters each, with one tag per key. Keys start with a lowercase letter,
   * followed by lowercase letters, digits, `_`, `-`, `.` or `/`. Keys that runs already
   * carry are rejected: `run_id`, `benchmark`, `benchmark_id`, `model`, `concurrency`,
   * `streaming`, `phase`, `sweep_id`, `org_id`, `dynamo_graph_deployment`, `app`,
   * `service`, `env`, `kube_namespace`, `datacenter`, `inference_source` and `gpu_type`.
   * Not part of the run definition. On update, they replace the stored tags as a whole, and
   * `[]` removes them.
   */
  "tags"?: Array<string>;
  /**
   * Latency targets. A request within all of them counts as a good request. Zero or omitted means no target.
   */
  "targets"?: GpuBenchmarkTargets;
  /**
   * The traffic of a run: synthetic prompts, a scenario, or the organization's own dataset. Part of the run definition. On update, it replaces the stored workload as a whole.
   */
  "workload"?: GpuBenchmarkWorkload;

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
    deployment: {
      baseName: "deployment",
      type: "GpuBenchmarkDeployment",
    },
    endpoint: {
      baseName: "endpoint",
      type: "GpuBenchmarkEndpointInput",
      required: true,
    },
    gpu: {
      baseName: "gpu",
      type: "GpuBenchmarkGpu",
    },
    location: {
      baseName: "location",
      type: "GpuBenchmarkLocation",
    },
    maxDurationSeconds: {
      baseName: "max_duration_seconds",
      type: "number",
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    schedule: {
      baseName: "schedule",
      type: "GpuBenchmarkScheduleInput",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    targets: {
      baseName: "targets",
      type: "GpuBenchmarkTargets",
    },
    workload: {
      baseName: "workload",
      type: "GpuBenchmarkWorkload",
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
    return GpuBenchmarkCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
