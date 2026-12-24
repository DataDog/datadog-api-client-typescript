/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionMetricAggregation } from "./FormulaAndFunctionMetricAggregation";
import { FormulaAndFunctionProcessQueryDataSource } from "./FormulaAndFunctionProcessQueryDataSource";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula And Function Process Query Definition.
 */
export class FormulaAndFunctionProcessQueryDefinition {
  /**
   * Formula And Function Metric Aggregation.
   */
  "aggregator"?: FormulaAndFunctionMetricAggregation;
  /**
   * Formula And Function Process Query Data Source.
   */
  "dataSource": FormulaAndFunctionProcessQueryDataSource;
  /**
   * Is normalized cpu.
   */
  "isNormalizedCpu"?: boolean;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Metric.
   */
  "metric": string;
  /**
   * Name of query for use in formulas.
   */
  "name": string;
  /**
   * Search string, uses the events-platform search grammar to match process / container data tags or process names
   */
  "queryFilter"?: string;
  /**
   * Query Sort Order.
   */
  "sort"?: QuerySortOrder;
  /**
   * Tag filters.
   */
  "tagFilters"?: Array<string>;
  /**
   * Text filter.
   */
  "textFilter"?: string;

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
    dataSource: {
      baseName: "data_source",
      type: "FormulaAndFunctionProcessQueryDataSource",
      required: true,
    },
    isNormalizedCpu: {
      baseName: "is_normalized_cpu",
      type: "boolean",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    metric: {
      baseName: "metric",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    queryFilter: {
      baseName: "query_filter",
      type: "string",
    },
    sort: {
      baseName: "sort",
      type: "QuerySortOrder",
    },
    tagFilters: {
      baseName: "tag_filters",
      type: "Array<string>",
    },
    textFilter: {
      baseName: "text_filter",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaAndFunctionProcessQueryDefinition.attributeTypeMap;
  }

  public constructor() {}
}
