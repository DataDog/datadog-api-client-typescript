import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * JSON:API resource type for RUM session timeseries.
 */
export type RUMTimeseriesType = typeof TIMESERIES | UnparsedObject;
export const TIMESERIES = "timeseries";
