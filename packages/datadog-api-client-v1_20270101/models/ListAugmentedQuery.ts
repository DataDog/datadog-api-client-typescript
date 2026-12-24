/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AugmentedQueryJoinCondition } from "./AugmentedQueryJoinCondition";
import { CompositeSourceBaseQuery } from "./CompositeSourceBaseQuery";
import { CompositeSourceSubQuery } from "./CompositeSourceSubQuery";
import { EventsContext } from "./EventsContext";
import { ListAugmentedQueryDataSource } from "./ListAugmentedQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A list query representing the result of augmenting one source query (base_query) by another query (augment_query)
 * This query type represents performing a data join and then listing out the result rows
 */
export class ListAugmentedQuery {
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
   * Used to support view-in-context on the events stream
   */
  "context"?: EventsContext;
  /**
   * Data source for the query.
   */
  "dataSource": ListAugmentedQueryDataSource;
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
    context: {
      baseName: "context",
      type: "EventsContext",
    },
    dataSource: {
      baseName: "data_source",
      type: "ListAugmentedQueryDataSource",
      required: true,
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
    return ListAugmentedQuery.attributeTypeMap;
  }

  public constructor() {}
}
