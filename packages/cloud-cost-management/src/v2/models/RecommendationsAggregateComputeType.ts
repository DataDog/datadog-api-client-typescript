import { UnparsedObject } from "@datadog/datadog-api-client-core";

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
