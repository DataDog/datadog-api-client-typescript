/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Inference engine of the deployment.
 */

export type GpuBenchmarkInferenceEngine =
  | typeof VLLM
  | typeof SGLANG
  | typeof TRTLLM
  | typeof UNKNOWN
  | UnparsedObject;
export const VLLM = "vllm";
export const SGLANG = "sglang";
export const TRTLLM = "trtllm";
export const UNKNOWN = "unknown";
