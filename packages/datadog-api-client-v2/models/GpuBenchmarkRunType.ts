/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type of the GPU benchmark run resource.
 */

export type GpuBenchmarkRunType = typeof GPU_BENCHMARK_RUNS | UnparsedObject;
export const GPU_BENCHMARK_RUNS = "gpu_benchmark_runs";
