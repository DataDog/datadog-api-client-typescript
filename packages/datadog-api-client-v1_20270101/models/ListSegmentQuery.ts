/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CompositeEventsPlatformQuery } from "./CompositeEventsPlatformQuery";
import { EventsContext } from "./EventsContext";
import { ListSegmentQueryDataSource } from "./ListSegmentQueryDataSource";
import { SegmentQueryRef } from "./SegmentQueryRef";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * List segment queries will be converted to either a ListFilteredQuery or a ListAugmentedQuery based on the segment query definition fetched using the segment id
 * This conversion happens right before fetching the query results
 */
export class ListSegmentQuery {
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
  "dataSource": ListSegmentQueryDataSource;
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
    context: {
      baseName: "context",
      type: "EventsContext",
    },
    dataSource: {
      baseName: "data_source",
      type: "ListSegmentQueryDataSource",
      required: true,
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
    return ListSegmentQuery.attributeTypeMap;
  }

  public constructor() {}
}
