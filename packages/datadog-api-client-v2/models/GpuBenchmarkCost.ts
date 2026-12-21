/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkCostGpus } from "./GpuBenchmarkCostGpus";
import { GpuBenchmarkCostSource } from "./GpuBenchmarkCostSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Estimated cost of the GPUs serving the run, at the run's load: every GPU of the
 * deployment as the run started (or else the benchmark's declared GPUs) counts for the
 * whole time, and input tokens, CPU, networking, storage and idle time are left out. Set
 * only when every GPU has a price: the benchmark's `gpu.hour_price_usd`, a Cloud Cost
 * Management catalog price, or a list price. Computed when the run is read, so price updates
 * apply to past runs.
 */
export class GpuBenchmarkCost {
  /**
   * The priced GPUs, by role.
   */
  "gpus": Array<GpuBenchmarkCostGpus>;
  /**
   * Where the price comes from. `benchmark` is the benchmark's `gpu.hour_price_usd`;
   * `cloud_cost_management` is Cloud Cost Management's on-demand catalog price of each GPU's
   * instance; `list_price` is an on-demand cloud list price for the GPU model, used for at
   * least one GPU.
   */
  "source": GpuBenchmarkCostSource;
  /**
   * Price of all the deployment's GPUs for an hour, in US dollars.
   */
  "usdPerHour": number;
  /**
   * Cost of one million output tokens at the run's output throughput, in US dollars. Set once the run's results are recorded.
   */
  "usdPerMillionOutputTokens"?: number;
  /**
   * Cost of one million input and output tokens at the run's total throughput, in US dollars. Set once the run's results are recorded.
   */
  "usdPerMillionTotalTokens"?: number;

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
    gpus: {
      baseName: "gpus",
      type: "Array<GpuBenchmarkCostGpus>",
      required: true,
    },
    source: {
      baseName: "source",
      type: "GpuBenchmarkCostSource",
      required: true,
    },
    usdPerHour: {
      baseName: "usd_per_hour",
      type: "number",
      required: true,
      format: "double",
    },
    usdPerMillionOutputTokens: {
      baseName: "usd_per_million_output_tokens",
      type: "number",
      format: "double",
    },
    usdPerMillionTotalTokens: {
      baseName: "usd_per_million_total_tokens",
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
    return GpuBenchmarkCost.attributeTypeMap;
  }

  public constructor() {}
}
