import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * `alphabetical` orders by the field's value; `measure` orders by one of the request's computes.
 */
export type RecommendationsAggregateSortType =
  | typeof ALPHABETICAL
  | typeof MEASURE
  | UnparsedObject;
export const ALPHABETICAL = "alphabetical";
export const MEASURE = "measure";
