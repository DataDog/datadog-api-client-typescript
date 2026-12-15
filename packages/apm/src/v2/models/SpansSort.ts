import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Sort parameters when querying spans.
 * The default is `-timestamp` (newest first). With `timestamp`, results start at `filter.from`,
 * so one page may not reach the end of the time range.
 * Spans are ordered by their end time (`end_timestamp`), the same time that `filter.from`
 * and `filter.to` apply to.
 */
export type SpansSort =
  | typeof TIMESTAMP_ASCENDING
  | typeof TIMESTAMP_DESCENDING
  | UnparsedObject;
export const TIMESTAMP_ASCENDING = "timestamp";
export const TIMESTAMP_DESCENDING = "-timestamp";
