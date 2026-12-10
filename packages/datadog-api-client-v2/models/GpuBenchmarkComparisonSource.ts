/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How the run compared with was picked: `requested` with `with`, the benchmark's pinned `baseline`, or the `previous` completed run with the same definition.
 */

export type GpuBenchmarkComparisonSource =
  | typeof REQUESTED
  | typeof BASELINE
  | typeof PREVIOUS
  | UnparsedObject;
export const REQUESTED = "requested";
export const BASELINE = "baseline";
export const PREVIOUS = "previous";
