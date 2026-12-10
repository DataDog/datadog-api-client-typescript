/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The metrics a model deployment is read from.
 */

export type GpuBenchmarkDeploymentSource =
  | typeof DYNAMO
  | typeof VLLM
  | typeof SGLANG
  | UnparsedObject;
export const DYNAMO = "dynamo";
export const VLLM = "vllm";
export const SGLANG = "sglang";
