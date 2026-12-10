/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A run against the run it is compared with: a `regression` if a headline number got significantly worse, an `improvement` if at least one got better and none worse, `neutral` if all are within noise, `not_comparable` if a run has no results or the settings differ.
 */

export type GpuBenchmarkVerdict =
  | typeof IMPROVEMENT
  | typeof REGRESSION
  | typeof NEUTRAL
  | typeof NOT_COMPARABLE
  | UnparsedObject;
export const IMPROVEMENT = "improvement";
export const REGRESSION = "regression";
export const NEUTRAL = "neutral";
export const NOT_COMPARABLE = "not_comparable";
