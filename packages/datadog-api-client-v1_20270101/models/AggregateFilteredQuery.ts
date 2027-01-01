/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AggregateFilteredQueryDataSource } from "./AggregateFilteredQueryDataSource";
import { CompositeCompute } from "./CompositeCompute";
import { CompositeEventsPlatformQuery } from "./CompositeEventsPlatformQuery";
import { CompositeSourceSubQuery } from "./CompositeSourceSubQuery";
import { FilteredQueryFilterItem } from "./FilteredQueryFilterItem";
import { ProductAnalyticsGroupBy } from "./ProductAnalyticsGroupBy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Aggregate query results computed based on a filtered stream of data results.
 * This query type represents filtering the base_query using the filter_query, and then aggregating the resulting rows
 */
export class AggregateFilteredQuery {
  /**
   * Query the events platform for a list of events - also supports optional aggregations
   */
  "baseQuery": CompositeEventsPlatformQuery;
  /**
   * Aggregations to compute over the data results from the filtered list.
   * This is a required field for aggregate queries.
   */
  "compute": Array<CompositeCompute>;
  /**
   * Data source for the query.
   */
  "dataSource": AggregateFilteredQueryDataSource;
  /**
   * Queries which can be used within the composite queries API as sub-queries
   * These can be used as the right side of a joined query
   * For example, a filter_query or an augment_query
   */
  "filterQuery": CompositeSourceSubQuery;
  /**
   * Filters.
   */
  "filters": Array<FilteredQueryFilterItem>;
  /**
   * How to group the results of the aggregate query
   * undefined or empty array means no grouping
   */
  "groupBy"?: Array<ProductAnalyticsGroupBy>;
  /**
   * Name.
   */
  "name": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    baseQuery: {
      baseName: "base_query",
      type: "CompositeEventsPlatformQuery",
      required: true,
    },
    compute: {
      baseName: "compute",
      type: "Array<CompositeCompute>",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "AggregateFilteredQueryDataSource",
      required: true,
    },
    filterQuery: {
      baseName: "filter_query",
      type: "CompositeSourceSubQuery",
      required: true,
    },
    filters: {
      baseName: "filters",
      type: "Array<FilteredQueryFilterItem>",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<ProductAnalyticsGroupBy>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return AggregateFilteredQuery.attributeTypeMap;
  }

  public constructor() {}
}
