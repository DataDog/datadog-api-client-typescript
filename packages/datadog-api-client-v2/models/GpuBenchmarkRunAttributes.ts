/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkCost } from "./GpuBenchmarkCost";
import { GpuBenchmarkDeployment } from "./GpuBenchmarkDeployment";
import { GpuBenchmarkDeploymentConfig } from "./GpuBenchmarkDeploymentConfig";
import { GpuBenchmarkEndpoint } from "./GpuBenchmarkEndpoint";
import { GpuBenchmarkGpu } from "./GpuBenchmarkGpu";
import { GpuBenchmarkLocation } from "./GpuBenchmarkLocation";
import { GpuBenchmarkRunSource } from "./GpuBenchmarkRunSource";
import { GpuBenchmarkRunStatus } from "./GpuBenchmarkRunStatus";
import { GpuBenchmarkRunSummary } from "./GpuBenchmarkRunSummary";
import { GpuBenchmarkRunVerdict } from "./GpuBenchmarkRunVerdict";
import { GpuBenchmarkTargets } from "./GpuBenchmarkTargets";
import { GpuBenchmarkWorkload } from "./GpuBenchmarkWorkload";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a GPU benchmark run. The endpoint, location, workload, deployment, tags and GPUs are the benchmark's when the run started.
 */
export class GpuBenchmarkRunAttributes {
  /**
   * ID of the benchmark.
   */
  "benchmarkId": string;
  /**
   * When a cancel of the run was requested.
   */
  "cancelRequestedAt"?: Date;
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
   * When the run started.
   */
  "createdAt": Date;
  /**
   * UUID of the user who started the run.
   */
  "createdBy": string;
  /**
   * Version of the benchmark's run definition the run used.
   */
  "definitionVersion": Int64;
  /**
   * The model deployment behind the endpoint, as GPU Monitoring identifies it. Runs record it, so runs of different benchmarks can be compared by deployment. Not part of the run definition.
   */
  "deployment"?: GpuBenchmarkDeployment;
  /**
   * How the run's deployment was configured, read from your Datadog data when the run started and when it ended. A phase is omitted until it is captured. Only returned when getting a single run.
   */
  "deploymentConfig"?: GpuBenchmarkDeploymentConfig;
  /**
   * The OpenAI-compatible chat completions endpoint under test.
   */
  "endpoint": GpuBenchmarkEndpoint;
  /**
   * When the run reached a final status.
   */
  "finishedAt"?: Date;
  /**
   * The GPUs behind the endpoint, as the benchmark declares them, for endpoints whose
   * deployment configuration GPU Monitoring can't read, such as a hosted API. Sweep steps
   * count GPUs from `count` when a run has no captured configuration, and runs are tagged
   * `gpu_type` with `type`. Not part of the run definition. On update, it replaces the
   * declared GPUs as a whole, and `{}` clears them.
   */
  "gpu"?: GpuBenchmarkGpu;
  /**
   * When an imported run was imported. Its `created_at` and `finished_at` are when it ran.
   */
  "importedAt"?: Date;
  /**
   * Where runs execute. Part of the run definition.
   */
  "location": GpuBenchmarkLocation;
  /**
   * The run is stopped if it lasts longer.
   */
  "maxDurationSeconds": Int64;
  /**
   * Why the run failed, was invalid or timed out.
   */
  "reason"?: string;
  /**
   * Who ran the run: `datadog` from Datadog's infrastructure, `cluster` in your cluster through its Private Action Runner, or `imported`: run by you and imported from its AIPerf summary.
   */
  "source"?: GpuBenchmarkRunSource;
  /**
   * Status of a run. `queued`, `applying`, `running` and `collecting` are in progress; `completed`, `cancelled`, `failed`, `invalid` and `timeout` are final.
   */
  "status": GpuBenchmarkRunStatus;
  /**
   * Results of a run, once recorded: latencies in milliseconds, throughput per second.
   */
  "summary"?: GpuBenchmarkRunSummary;
  /**
   * ID of the sweep the run is a step of.
   */
  "sweepId"?: string;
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
   * Last update time.
   */
  "updatedAt": Date;
  /**
   * The run compared with its benchmark's baseline or previous run. Only returned with a single run that has results.
   */
  "verdict"?: GpuBenchmarkRunVerdict;
  /**
   * The traffic of a run: synthetic prompts, a scenario, or the organization's own dataset. Part of the run definition. On update, it replaces the stored workload as a whole.
   */
  "workload": GpuBenchmarkWorkload;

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
    cost: {
      baseName: "cost",
      type: "GpuBenchmarkCost",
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
    deployment: {
      baseName: "deployment",
      type: "GpuBenchmarkDeployment",
    },
    deploymentConfig: {
      baseName: "deployment_config",
      type: "GpuBenchmarkDeploymentConfig",
    },
    endpoint: {
      baseName: "endpoint",
      type: "GpuBenchmarkEndpoint",
      required: true,
    },
    finishedAt: {
      baseName: "finished_at",
      type: "Date",
      format: "date-time",
    },
    gpu: {
      baseName: "gpu",
      type: "GpuBenchmarkGpu",
    },
    importedAt: {
      baseName: "imported_at",
      type: "Date",
      format: "date-time",
    },
    location: {
      baseName: "location",
      type: "GpuBenchmarkLocation",
      required: true,
    },
    maxDurationSeconds: {
      baseName: "max_duration_seconds",
      type: "number",
      required: true,
      format: "int64",
    },
    reason: {
      baseName: "reason",
      type: "string",
    },
    source: {
      baseName: "source",
      type: "GpuBenchmarkRunSource",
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
    sweepId: {
      baseName: "sweep_id",
      type: "string",
      format: "uuid",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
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
    verdict: {
      baseName: "verdict",
      type: "GpuBenchmarkRunVerdict",
    },
    workload: {
      baseName: "workload",
      type: "GpuBenchmarkWorkload",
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
    return GpuBenchmarkRunAttributes.attributeTypeMap;
  }

  public constructor() {}
}
