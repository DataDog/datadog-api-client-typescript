/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Outcome of a sweep: `found` (a level above the result failed), `reached_max` (the highest level tried passed, so the result is a lower bound) or `none` (even the lowest level failed).
 */

export type GpuBenchmarkSweepResultKind =
  | typeof FOUND
  | typeof REACHED_MAX
  | typeof NONE
  | UnparsedObject;
export const FOUND = "found";
export const REACHED_MAX = "reached_max";
export const NONE = "none";
