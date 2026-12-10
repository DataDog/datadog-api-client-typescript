/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The JSON:API type of an uploaded benchmark dataset part.
 */

export type GpuBenchmarkDatasetPartType =
  | typeof GPU_BENCHMARK_DATASET_PARTS
  | UnparsedObject;
export const GPU_BENCHMARK_DATASET_PARTS = "gpu_benchmark_dataset_parts";
