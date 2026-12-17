/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkComparability } from "./GpuBenchmarkComparability";
import { GpuBenchmarkComparisonSource } from "./GpuBenchmarkComparisonSource";
import { GpuBenchmarkMetricDelta } from "./GpuBenchmarkMetricDelta";
import { GpuBenchmarkVerdict } from "./GpuBenchmarkVerdict";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The run compared with its benchmark's baseline or previous run. Only returned with a single run that has results.
 */
export class GpuBenchmarkRunVerdict {
  /**
   * Whether two runs measure the same thing. `settings_changed`: a field of the run definition differs; across benchmarks, only the workload and the request body count. `source_changed`: the settings match, but only one of the runs was imported, so they were measured from different networks.
   */
  "comparability": GpuBenchmarkComparability;
  /**
   * The run compared with.
   */
  "comparedWithRunId": string;
  /**
   * Whether the run compared with belongs to another benchmark.
   */
  "crossBenchmark": boolean;
  /**
   * Deltas of the headline numbers.
   */
  "metrics": Array<GpuBenchmarkMetricDelta>;
  /**
   * Why the verdict is not_comparable, or the metrics behind it.
   */
  "reason"?: string;
  /**
   * How the run compared with was picked: `requested` with `with`, the benchmark's pinned `baseline`, or the `previous` completed run with the same definition.
   */
  "source": GpuBenchmarkComparisonSource;
  /**
   * A run against the run it is compared with: a `regression` if a headline number got significantly worse, an `improvement` if at least one got better and none worse, `neutral` if all are within noise, `not_comparable` if a run has no results or the settings differ.
   */
  "verdict": GpuBenchmarkVerdict;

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
    comparedWithRunId: {
      baseName: "compared_with_run_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    crossBenchmark: {
      baseName: "cross_benchmark",
      type: "boolean",
      required: true,
    },
    metrics: {
      baseName: "metrics",
      type: "Array<GpuBenchmarkMetricDelta>",
      required: true,
    },
    reason: {
      baseName: "reason",
      type: "string",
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
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GpuBenchmarkRunVerdict.attributeTypeMap;
  }

  public constructor() {}
}
