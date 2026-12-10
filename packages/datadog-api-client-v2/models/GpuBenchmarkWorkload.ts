/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkDistribution } from "./GpuBenchmarkDistribution";
import { GpuBenchmarkScenario } from "./GpuBenchmarkScenario";
import { GpuBenchmarkWorkloadDataset } from "./GpuBenchmarkWorkloadDataset";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The traffic of a run: synthetic prompts, a scenario, or the organization's own dataset. Part of the run definition. On update, it replaces the stored workload as a whole.
 */
export class GpuBenchmarkWorkload {
  /**
   * Number of requests in flight at once: 1 to 1024, or with a scenario, the number of sessions replayed at once, 1 to 128.
   */
  "concurrency": Int64;
  /**
   * A dataset of the organization, replayed instead of synthetic prompts: `input_tokens`,
   * `output_tokens`, `turns` and `dataset_entries` keep their values but are ignored. Not
   * allowed with a scenario. The dataset must be ready, and where the benchmark runs: an
   * uploaded dataset for runs from Datadog, a dataset in the same cluster for runs in a
   * cluster.
   */
  "dataset"?: GpuBenchmarkWorkloadDataset;
  /**
   * Number of synthetic conversations generated and cycled through.
   */
  "datasetEntries"?: Int64;
  /**
   * Pins each replayed request's `min_tokens` to its recorded output length, so that a server that ends responses early, for example after a tool call despite `ignore_eos`, still generates the recorded tokens. Only with `scenario` or `dataset`.
   */
  "forceMinTokens"?: boolean;
  /**
   * A normal distribution of a count, such as tokens or turns.
   */
  "inputTokens": GpuBenchmarkDistribution;
  /**
   * A normal distribution of a count, such as tokens or turns.
   */
  "outputTokens": GpuBenchmarkDistribution;
  /**
   * Seed of prompt generation, so that runs send the same prompts. Unset leaves runs unseeded, except a scenario's, which default to 42.
   */
  "randomSeed"?: Int64;
  /**
   * Number of requests measured. Every turn of a conversation counts.
   */
  "requestCount": Int64;
  /**
   * A named AIPerf scenario, which fixes everything but the load.
   */
  "scenario"?: GpuBenchmarkScenario;
  /**
   * A normal distribution of a count, such as tokens or turns.
   */
  "turns"?: GpuBenchmarkDistribution;
  /**
   * Concurrency of the warm-up phase. Defaults to `concurrency`.
   */
  "warmupConcurrency"?: Int64;
  /**
   * Number of requests sent before measuring.
   */
  "warmupRequestCount": Int64;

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
    dataset: {
      baseName: "dataset",
      type: "GpuBenchmarkWorkloadDataset",
    },
    datasetEntries: {
      baseName: "dataset_entries",
      type: "number",
      format: "int64",
    },
    forceMinTokens: {
      baseName: "force_min_tokens",
      type: "boolean",
    },
    inputTokens: {
      baseName: "input_tokens",
      type: "GpuBenchmarkDistribution",
      required: true,
    },
    outputTokens: {
      baseName: "output_tokens",
      type: "GpuBenchmarkDistribution",
      required: true,
    },
    randomSeed: {
      baseName: "random_seed",
      type: "number",
      format: "int64",
    },
    requestCount: {
      baseName: "request_count",
      type: "number",
      required: true,
      format: "int64",
    },
    scenario: {
      baseName: "scenario",
      type: "GpuBenchmarkScenario",
    },
    turns: {
      baseName: "turns",
      type: "GpuBenchmarkDistribution",
    },
    warmupConcurrency: {
      baseName: "warmup_concurrency",
      type: "number",
      format: "int64",
    },
    warmupRequestCount: {
      baseName: "warmup_request_count",
      type: "number",
      required: true,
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
    return GpuBenchmarkWorkload.attributeTypeMap;
  }

  public constructor() {}
}
