/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkComparability } from "./GpuBenchmarkComparability";
import { GpuBenchmarkComparisonSource } from "./GpuBenchmarkComparisonSource";
import { GpuBenchmarkDeploymentSettingDiff } from "./GpuBenchmarkDeploymentSettingDiff";
import { GpuBenchmarkMetricDelta } from "./GpuBenchmarkMetricDelta";
import { GpuBenchmarkSettingDiff } from "./GpuBenchmarkSettingDiff";
import { GpuBenchmarkVerdict } from "./GpuBenchmarkVerdict";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A step of a sweep compared with another run at the same concurrency.
 */
export class GpuBenchmarkSweepComparisonStep {
  /**
   * Whether two runs measure the same thing. `settings_changed`: a field of the run definition differs; across benchmarks, only the workload and the request body count. `source_changed`: the settings match, but only one of the runs was imported, so they were measured from different networks.
   */
  "comparability": GpuBenchmarkComparability;
  /**
   * The step's concurrency.
   */
  "concurrency": Int64;
  /**
   * Whether the runs belong to different benchmarks.
   */
  "crossBenchmark": boolean;
  /**
   * The settings of the deployments' start captures that differ, matching groups by role. Null when either run has no capture. They never make the runs not comparable.
   */
  "deploymentSettings"?: Array<GpuBenchmarkDeploymentSettingDiff>;
  /**
   * Deltas of the headline numbers.
   */
  "metrics": Array<GpuBenchmarkMetricDelta>;
  /**
   * The step's run.
   */
  "runId": string;
  /**
   * The fields of the run definition that differ.
   */
  "settings": Array<GpuBenchmarkSettingDiff>;
  /**
   * How the run compared with was picked: `requested` with `with`, the benchmark's pinned `baseline`, or the `previous` completed run with the same definition.
   */
  "source": GpuBenchmarkComparisonSource;
  /**
   * A run against the run it is compared with: a `regression` if a headline number got significantly worse, an `improvement` if at least one got better and none worse, `neutral` if all are within noise, `not_comparable` if a run has no results or the settings differ.
   */
  "verdict": GpuBenchmarkVerdict;
  /**
   * Why the verdict is not_comparable, or the metrics behind it.
   */
  "verdictReason"?: string;
  /**
   * The run compared with.
   */
  "withRunId": string;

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
    comparability: {
      baseName: "comparability",
      type: "GpuBenchmarkComparability",
      required: true,
    },
    concurrency: {
      baseName: "concurrency",
      type: "number",
      required: true,
      format: "int64",
    },
    crossBenchmark: {
      baseName: "cross_benchmark",
      type: "boolean",
      required: true,
    },
    deploymentSettings: {
      baseName: "deployment_settings",
      type: "Array<GpuBenchmarkDeploymentSettingDiff>",
    },
    metrics: {
      baseName: "metrics",
      type: "Array<GpuBenchmarkMetricDelta>",
      required: true,
    },
    runId: {
      baseName: "run_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    settings: {
      baseName: "settings",
      type: "Array<GpuBenchmarkSettingDiff>",
      required: true,
    },
    source: {
      baseName: "source",
      type: "GpuBenchmarkComparisonSource",
      required: true,
    },
    verdict: {
      baseName: "verdict",
      type: "GpuBenchmarkVerdict",
      required: true,
    },
    verdictReason: {
      baseName: "verdict_reason",
      type: "string",
    },
    withRunId: {
      baseName: "with_run_id",
      type: "string",
      required: true,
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
    return GpuBenchmarkSweepComparisonStep.attributeTypeMap;
  }

  public constructor() {}
}
