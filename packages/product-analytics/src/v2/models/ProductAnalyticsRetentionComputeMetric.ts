import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The retention metric to compute. Use `__dd.retention` for the number of retained entities, or
 * `__dd.retention_rate` for the share of the cohort that was retained. The API rejects any other value.
 */
export type ProductAnalyticsRetentionComputeMetric =
  | typeof RETENTION
  | typeof RETENTION_RATE
  | UnparsedObject;
export const RETENTION = "__dd.retention";
export const RETENTION_RATE = "__dd.retention_rate";
