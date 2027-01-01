/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionMetricAggregation } from "./FormulaAndFunctionMetricAggregation";
import { FormulaAndFunctionMetricDataSource } from "./FormulaAndFunctionMetricDataSource";
import { FormulaAndFunctionMetricSemanticMode } from "./FormulaAndFunctionMetricSemanticMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula And Function Metric Query Definition.
 */
export class FormulaAndFunctionMetricQueryDefinition {
  /**
   * Formula And Function Metric Aggregation.
   */
  "aggregator"?: FormulaAndFunctionMetricAggregation;
  /**
   * Identifier of the BYOC (Bring Your Own Cloud) data plane to route this query to.
   * The value is a customer-defined data plane ID (e.g. `'dp-eu-central-1'`), sourced from
   * `GET /api/v2/byoc/dataplanes`. When undefined, the query is served by Datadog's default storage.
   */
  "byocCluster"?: string;
  /**
   * UUIDs of orgs to query, used when querying a different org than the one doing the querying (cross-org queries)
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Formula And Function Metric Data Source.
   */
  "dataSource": FormulaAndFunctionMetricDataSource;
  /**
   * Name of the query for use in formulas.
   */
  "name": string;
  /**
   * Query.
   */
  "query": string;
  /**
   * Semantic mode for metrics queries.
   * - `native`: Only include data matching the metric name specified in the query.
   * - `combined`: Include data for the named metric as well as equivalent metrics from other naming schemes (such as OpenTelemetry).
   */
  "semanticMode"?: FormulaAndFunctionMetricSemanticMode;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    aggregator: {
      baseName: "aggregator",
      type: "FormulaAndFunctionMetricAggregation",
    },
    byocCluster: {
      baseName: "byoc_cluster",
      type: "string",
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaAndFunctionMetricDataSource",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    semanticMode: {
      baseName: "semantic_mode",
      type: "FormulaAndFunctionMetricSemanticMode",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaAndFunctionMetricQueryDefinition.attributeTypeMap;
  }

  public constructor() {}
}
