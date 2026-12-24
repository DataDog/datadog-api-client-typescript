/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CompositeEventsPlatformQuery } from "./CompositeEventsPlatformQuery";
import { CompositeSourceSubQuery } from "./CompositeSourceSubQuery";
import { EventsContext } from "./EventsContext";
import { FilteredQueryFilterItem } from "./FilteredQueryFilterItem";
import { ListFilteredQueryDataSource } from "./ListFilteredQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A list query representing the result of filtering one source query (base_query) by checking inclusion in the results from another query (filter_query)
 * This query type represents filtering the data and then listing out the results
 */
export class ListFilteredQuery {
  /**
   * Query the events platform for a list of events - also supports optional aggregations
   */
  "baseQuery": CompositeEventsPlatformQuery;
  /**
   * Used to support view-in-context on the events stream
   */
  "context"?: EventsContext;
  /**
   * Data source for the query.
   */
  "dataSource": ListFilteredQueryDataSource;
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
    context: {
      baseName: "context",
      type: "EventsContext",
    },
    dataSource: {
      baseName: "data_source",
      type: "ListFilteredQueryDataSource",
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
    return ListFilteredQuery.attributeTypeMap;
  }

  public constructor() {}
}
