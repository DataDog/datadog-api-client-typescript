import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Name of the RUM session timeseries.
 */
export type RUMTimeseriesName = typeof CPU | typeof MEMORY | UnparsedObject;
export const CPU = "cpu";
export const MEMORY = "memory";
