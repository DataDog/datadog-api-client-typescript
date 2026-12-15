import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * JSON:API resource type for RUM session timeseries aggregations.
 */
export type RUMTimeseriesAggregateType =
  | typeof TIMESERIES_AGGREGATE
  | UnparsedObject;
export const TIMESERIES_AGGREGATE = "timeseries_aggregate";
