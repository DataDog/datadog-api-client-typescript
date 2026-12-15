import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * What was counted: `rule_query` for the rule's own query, or `log_source` for one source
 * it names, counted because the rule query matched nothing.
 */
export type SecurityMonitoringBatchMigrationResourceLogCoverageScope =
  | typeof RULE_QUERY
  | typeof LOG_SOURCE
  | UnparsedObject;
export const RULE_QUERY = "rule_query";
export const LOG_SOURCE = "log_source";
