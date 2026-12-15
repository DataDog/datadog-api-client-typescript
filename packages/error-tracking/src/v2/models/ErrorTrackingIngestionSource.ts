import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Error Tracking ingestion source.
 */
export type ErrorTrackingIngestionSource =
  | typeof APM
  | typeof LOGS
  | typeof RUM
  | typeof LLMOBS
  | UnparsedObject;
export const APM = "apm";
export const LOGS = "logs";
export const RUM = "rum";
export const LLMOBS = "llmobs";
