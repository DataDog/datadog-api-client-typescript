import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Aggregation operation to compute.
 */
export type RUMTimeseriesAggregation =
  | typeof MIN
  | typeof MAX
  | typeof AVG
  | typeof SUM
  | UnparsedObject;
export const MIN = "min";
export const MAX = "max";
export const AVG = "avg";
export const SUM = "sum";
