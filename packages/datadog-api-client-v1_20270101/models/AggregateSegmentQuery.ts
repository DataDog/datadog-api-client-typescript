/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AggregateSegmentQueryDataSource } from "./AggregateSegmentQueryDataSource";
import { CompositeCompute } from "./CompositeCompute";
import { CompositeEventsPlatformQuery } from "./CompositeEventsPlatformQuery";
import { ProductAnalyticsGroupBy } from "./ProductAnalyticsGroupBy";
import { SegmentQueryRef } from "./SegmentQueryRef";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Aggregate segment queries will be converted to either an AggregateFilteredQuery or an AggregateAugmentedQuery based on the segment query definition fetched using the segment id
 * This conversion happens right before fetching the query results
 */
export class AggregateSegmentQuery {
  /**
   * Query the events platform for a list of events - also supports optional aggregations
   */
  "baseQuery": CompositeEventsPlatformQuery;
  /**
   * Aggregations to compute over the data results from the segment.
   * This is a required field for aggregate queries.
   */
  "compute": Array<CompositeCompute>;
  /**
   * Data source for the query.
   */
  "dataSource": AggregateSegmentQueryDataSource;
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
   * Reference to a Product Analytics segment by ID.
   */
  "segmentQuery": SegmentQueryRef;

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
      type: "AggregateSegmentQueryDataSource",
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
    segmentQuery: {
      baseName: "segment_query",
      type: "SegmentQueryRef",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return AggregateSegmentQuery.attributeTypeMap;
  }

  public constructor() {}
}
