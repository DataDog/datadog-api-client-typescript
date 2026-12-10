/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * `total` returns one value per bucket. `timeseries` returns one point per `interval`. Defaults to
 * `timeseries` when the time range holds more than one generation or `interval` is set, and to
 * `total` otherwise.
 */

export type RecommendationsAggregateComputeType =
  | typeof TOTAL
  | typeof TIMESERIES
  | UnparsedObject;
export const TOTAL = "total";
export const TIMESERIES = "timeseries";
