/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventStreamQueryDataSource } from "./EventStreamQueryDataSource";
import { ListStreamSort } from "./ListStreamSort";
import { StorageType } from "./StorageType";
import { WidgetEventSize } from "./WidgetEventSize";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Event Stream Query.
 */
export class EventStreamQuery {
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Data source for the query.
   */
  "dataSource": EventStreamQueryDataSource;
  /**
   * Size to use to display an event.
   */
  "eventSize"?: WidgetEventSize;
  /**
   * List of indexes to query.
   */
  "indexes"?: Array<string>;
  /**
   * When true, the query rewriter also queries snapshot data alongside live data.
   */
  "querySnapshot"?: boolean;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * List Stream Sort.
   */
  "sort"?: ListStreamSort;
  /**
   * Storage Type.
   */
  "storage"?: StorageType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "EventStreamQueryDataSource",
      required: true,
    },
    eventSize: {
      baseName: "event_size",
      type: "WidgetEventSize",
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
    },
    querySnapshot: {
      baseName: "query_snapshot",
      type: "boolean",
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    sort: {
      baseName: "sort",
      type: "ListStreamSort",
    },
    storage: {
      baseName: "storage",
      type: "StorageType",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EventStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
