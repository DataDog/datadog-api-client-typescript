/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Where the price comes from. `benchmark` is the benchmark's `gpu.hour_price_usd`; `list_price` is an on-demand cloud list price for the GPU model.
 */

export type GpuBenchmarkCostSource =
  | typeof BENCHMARK
  | typeof LIST_PRICE
  | UnparsedObject;
export const BENCHMARK = "benchmark";
export const LIST_PRICE = "list_price";
