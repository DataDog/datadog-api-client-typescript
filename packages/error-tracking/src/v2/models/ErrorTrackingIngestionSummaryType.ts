import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Type of the ingestion summary resource.
 */
export type ErrorTrackingIngestionSummaryType =
  | typeof ERROR_TRACKING_INGESTION_SUMMARY
  | UnparsedObject;
export const ERROR_TRACKING_INGESTION_SUMMARY =
  "error_tracking_ingestion_summary";
