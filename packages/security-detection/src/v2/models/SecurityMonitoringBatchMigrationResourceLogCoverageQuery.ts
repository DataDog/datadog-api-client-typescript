import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityMonitoringBatchMigrationResourceLogCoverageError } from "./SecurityMonitoringBatchMigrationResourceLogCoverageError";
import { SecurityMonitoringBatchMigrationResourceLogCoverageScope } from "./SecurityMonitoringBatchMigrationResourceLogCoverageScope";

/**
 * The log counts for one query. A successful count has `from`, `to`, `total_count`, and
 * `siem_count`. A failed count has `error` instead.
 */
export class SecurityMonitoringBatchMigrationResourceLogCoverageQuery {
  /**
   * Why the count is missing. `query_failed` means the count query failed.
   */
  "error"?: SecurityMonitoringBatchMigrationResourceLogCoverageError;
  /**
   * The start of the counted time window, in RFC 3339 format.
   */
  "from"?: Date;
  /**
   * The log search query that was counted.
   */
  "query": string;
  /**
   * The index of the query in the rule's `queries`.
   */
  "ruleQueryIndex": number;
  /**
   * The name of the query in the rule, or an empty string if it has none.
   */
  "ruleQueryName": string;
  /**
   * What was counted: `rule_query` for the rule's own query, or `log_source` for one source
   * it names, counted because the rule query matched nothing.
   */
  "scope": SecurityMonitoringBatchMigrationResourceLogCoverageScope;
  /**
   * The number of those logs that Cloud SIEM analyzed.
   */
  "siemCount"?: number;
  /**
   * The end of the counted time window, in RFC 3339 format.
   */
  "to"?: Date;
  /**
   * The number of logs the query matched in the window, across all indexes and Flex storage.
   */
  "totalCount"?: number;
  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };
  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    error: {
      baseName: "error",
      type: "SecurityMonitoringBatchMigrationResourceLogCoverageError",
    },
    from: {
      baseName: "from",
      type: "Date",
      format: "date-time",
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    ruleQueryIndex: {
      baseName: "rule_query_index",
      type: "number",
      required: true,
      format: "int64",
    },
    ruleQueryName: {
      baseName: "rule_query_name",
      type: "string",
      required: true,
    },
    scope: {
      baseName: "scope",
      type: "SecurityMonitoringBatchMigrationResourceLogCoverageScope",
      required: true,
    },
    siemCount: {
      baseName: "siem_count",
      type: "number",
      format: "int64",
    },
    to: {
      baseName: "to",
      type: "Date",
      format: "date-time",
    },
    totalCount: {
      baseName: "total_count",
      type: "number",
      format: "int64",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SecurityMonitoringBatchMigrationResourceLogCoverageQuery.attributeTypeMap;
  }

  public constructor() {}
}
