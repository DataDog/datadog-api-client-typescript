import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Aggregation to compute. `cardinality` counts distinct values; `pc75` to `pc99` are percentiles.
 */
export type RecommendationsAggregateFunction =
  | typeof COUNT
  | typeof CARDINALITY
  | typeof SUM
  | typeof AVG
  | typeof MIN
  | typeof MAX
  | typeof MEDIAN
  | typeof PERCENTILE_75
  | typeof PERCENTILE_90
  | typeof PERCENTILE_95
  | typeof PERCENTILE_98
  | typeof PERCENTILE_99
  | UnparsedObject;
export const COUNT = "count";
export const CARDINALITY = "cardinality";
export const SUM = "sum";
export const AVG = "avg";
export const MIN = "min";
export const MAX = "max";
export const MEDIAN = "median";
export const PERCENTILE_75 = "pc75";
export const PERCENTILE_90 = "pc90";
export const PERCENTILE_95 = "pc95";
export const PERCENTILE_98 = "pc98";
export const PERCENTILE_99 = "pc99";
