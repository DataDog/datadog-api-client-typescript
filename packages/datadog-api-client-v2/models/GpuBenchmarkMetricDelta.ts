/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkMetricSignificance } from "./GpuBenchmarkMetricSignificance";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * One headline number of both runs. `base` is the run compared with.
 */
export class GpuBenchmarkMetricDelta {
  /**
   * The value of the run compared with.
   */
  "base"?: number;
  /**
   * Whether the change is an improvement. Omitted when it is within noise.
   */
  "better"?: boolean;
  /**
   * (value − base) ÷ base, in percent.
   */
  "deltaPct"?: number;
  /**
   * Whether a higher value is better, as for throughput, or worse, as for latency.
   */
  "higherIsBetter": boolean;
  /**
   * The metric: `ttft_p50_ms`, `itl_p90_ms`, `interactivity_p50` (1000 ÷ time per output token), `output_token_throughput`, `session_e2e_p50_s`, `cost_per_million_output_tokens_usd` and others.
   */
  "metric": string;
  /**
   * The p-value of the Welch t-test, for means.
   */
  "pValue"?: number;
  /**
   * Whether a delta is beyond noise: the Welch t-test (p < 0.05) for means, a 2% band otherwise.
   */
  "significance"?: GpuBenchmarkMetricSignificance;
  /**
   * The value of the run.
   */
  "value"?: number;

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
    base: {
      baseName: "base",
      type: "number",
      format: "double",
    },
    better: {
      baseName: "better",
      type: "boolean",
    },
    deltaPct: {
      baseName: "delta_pct",
      type: "number",
      format: "double",
    },
    higherIsBetter: {
      baseName: "higher_is_better",
      type: "boolean",
      required: true,
    },
    metric: {
      baseName: "metric",
      type: "string",
      required: true,
    },
    pValue: {
      baseName: "p_value",
      type: "number",
      format: "double",
    },
    significance: {
      baseName: "significance",
      type: "GpuBenchmarkMetricSignificance",
    },
    value: {
      baseName: "value",
      type: "number",
      format: "double",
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
    return GpuBenchmarkMetricDelta.attributeTypeMap;
  }

  public constructor() {}
}
