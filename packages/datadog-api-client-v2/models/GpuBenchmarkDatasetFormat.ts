/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The format of the records of a benchmark dataset.
 */

export type GpuBenchmarkDatasetFormat =
  | typeof MOONCAKE_TRACE
  | typeof WEKA_TRACE
  | UnparsedObject;
export const MOONCAKE_TRACE = "mooncake_trace";
export const WEKA_TRACE = "weka_trace";
