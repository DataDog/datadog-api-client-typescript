import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of sorting algorithm. `alphabetical` sorts buckets by the facet value, while `measure` sorts them by a computed aggregation. A sort that sets `aggregation` or `metric` must use `measure`.
 */
export type RUMAggregateSortType =
  | typeof ALPHABETICAL
  | typeof MEASURE
  | UnparsedObject;
export const ALPHABETICAL = "alphabetical";
export const MEASURE = "measure";
