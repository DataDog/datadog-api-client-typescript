/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaDataQualityMetricsQueryAnomalyOptions } from "./FormulaDataQualityMetricsQueryAnomalyOptions";
import { FormulaDataQualityMetricsQueryDataSource } from "./FormulaDataQualityMetricsQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query over Data Quality Metrics data.
 *
 * This query type is used to retrieve metrics about data quality for customer data entities.
 * Data quality metrics track various aspects of data health like row counts, freshness,
 * completeness, and anomalies across different data platforms (Snowflake, BigQuery, etc.).
 */
export class FormulaDataQualityMetricsQuery {
  /**
   * Formula Data Quality Metrics Query Anomaly Options.
   */
  "anomalyOptions"?: FormulaDataQualityMetricsQueryAnomalyOptions;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaDataQualityMetricsQueryDataSource;
  /**
   * Filter expression used to match data entities (for example, `entity_id:("abcd12345" OR "face67890")`).
   */
  "filter": string;
  /**
   * Optional grouping fields for aggregation.
   *
   * Array of tag names to group results by. Common grouping fields include:
   * - Entity fields: "platform", "account", "database", "schema", "table"
   */
  "groupBy"?: Array<string>;
  /**
   * The data quality measure to query for. In most cases, this is the same as the
   * measure stored on the monitor, for example:
   *
   * - row_count
   * - freshness
   * - uniqueness
   */
  "measure": string;
  /**
   * The variable name that will be used in a formula expression
   */
  "name": string;
  /**
   * Optional scoping expression to further filter metrics. Uses metrics filter syntax.
   * This is useful when an entity has been configured to emit metrics with additional tags.
   */
  "scope"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    anomalyOptions: {
      baseName: "anomaly_options",
      type: "FormulaDataQualityMetricsQueryAnomalyOptions",
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaDataQualityMetricsQueryDataSource",
      required: true,
    },
    filter: {
      baseName: "filter",
      type: "string",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<string>",
    },
    measure: {
      baseName: "measure",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    scope: {
      baseName: "scope",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaDataQualityMetricsQuery.attributeTypeMap;
  }

  public constructor() {}
}
