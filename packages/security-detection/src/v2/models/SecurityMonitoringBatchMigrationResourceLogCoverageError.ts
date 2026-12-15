import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Why the count is missing. `query_failed` means the count query failed.
 */
export type SecurityMonitoringBatchMigrationResourceLogCoverageError =
  | typeof QUERY_FAILED
  | UnparsedObject;
export const QUERY_FAILED = "query_failed";
