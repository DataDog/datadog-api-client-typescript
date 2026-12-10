/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type of the GPU benchmark sweep resource.
 */

export type GpuBenchmarkSweepType =
  | typeof GPU_BENCHMARK_SWEEPS
  | UnparsedObject;
export const GPU_BENCHMARK_SWEEPS = "gpu_benchmark_sweeps";
