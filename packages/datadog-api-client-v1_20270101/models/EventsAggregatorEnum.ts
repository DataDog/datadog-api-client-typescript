/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Events Aggregator Enum.
 */

export type EventsAggregatorEnum =
  | typeof MIN
  | typeof AVG
  | typeof SUM
  | typeof MAX
  | typeof MEDIAN
  | typeof DELTA
  | typeof LATEST
  | typeof CARDINALITY
  | typeof EARLIEST
  | typeof MOST_FREQUENT
  | typeof COUNT
  | typeof ANY
  | UnparsedObject;
export const MIN = "min";
export const AVG = "avg";
export const SUM = "sum";
export const MAX = "max";
export const MEDIAN = "median";
export const DELTA = "delta";
export const LATEST = "latest";
export const CARDINALITY = "cardinality";
export const EARLIEST = "earliest";
export const MOST_FREQUENT = "most_frequent";
export const COUNT = "count";
export const ANY = "any";
