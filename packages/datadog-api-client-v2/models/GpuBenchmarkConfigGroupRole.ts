/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Role of a group of workers of the deployment.
 */

export type GpuBenchmarkConfigGroupRole =
  | typeof AGGREGATED
  | typeof PREFILL
  | typeof DECODE
  | typeof FRONTEND
  | UnparsedObject;
export const AGGREGATED = "aggregated";
export const PREFILL = "prefill";
export const DECODE = "decode";
export const FRONTEND = "frontend";
