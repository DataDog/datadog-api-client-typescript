/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AggregateAugmentedQueryDataSource } from "./AggregateAugmentedQueryDataSource";
import { AugmentedQueryJoinCondition } from "./AugmentedQueryJoinCondition";
import { CompositeCompute } from "./CompositeCompute";
import { CompositeSourceBaseQuery } from "./CompositeSourceBaseQuery";
import { CompositeSourceSubQuery } from "./CompositeSourceSubQuery";
import { ProductAnalyticsGroupBy } from "./ProductAnalyticsGroupBy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Aggregate query results computed from augmenting a source query (base_query) using another query (augment_query)
 * This query type represents performing a data join and then aggregating the results
 */
export class AggregateAugmentedQuery {
  /**
   * Queries which can be used within the composite queries API as sub-queries
   * These can be used as the right side of a joined query
   * For example, a filter_query or an augment_query
   */
  "augmentQuery": CompositeSourceSubQuery;
  /**
   * Query types which can be used as base queries in the composite queries API
   * These can be used as the left side of a joined query, which this API calls the base_query
   */
  "baseQuery": CompositeSourceBaseQuery;
  /**
   * Aggregations to compute over the data results from the filtered list.
   * This is a required field for aggregate queries.
   */
  "compute": Array<CompositeCompute>;
  /**
   * Data source for the query.
   */
  "dataSource": AggregateAugmentedQueryDataSource;
  /**
   * How to group the results of the aggregate query
   * undefined or empty array means no grouping
   */
  "groupBy"?: Array<ProductAnalyticsGroupBy>;
  /**
   * Join condition for an augmented dataset query.
   */
  "joinCondition": AugmentedQueryJoinCondition;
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
    augmentQuery: {
      baseName: "augment_query",
      type: "CompositeSourceSubQuery",
      required: true,
    },
    baseQuery: {
      baseName: "base_query",
      type: "CompositeSourceBaseQuery",
      required: true,
    },
    compute: {
      baseName: "compute",
      type: "Array<CompositeCompute>",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "AggregateAugmentedQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<ProductAnalyticsGroupBy>",
    },
    joinCondition: {
      baseName: "join_condition",
      type: "AugmentedQueryJoinCondition",
      required: true,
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
    return AggregateAugmentedQuery.attributeTypeMap;
  }

  public constructor() {}
}
