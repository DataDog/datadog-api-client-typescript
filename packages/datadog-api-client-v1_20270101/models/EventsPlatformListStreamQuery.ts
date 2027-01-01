/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPlatformStreamDataSource } from "./EventPlatformStreamDataSource";
import { ListStreamSort } from "./ListStreamSort";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Events Platform List Stream Query.
 */
export class EventsPlatformListStreamQuery {
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Union of the data sources that can be used by the List Stream widget, which use events platform tracks for storage.
   * These are supported by the EventPlatformStream widget
   */
  "dataSource": EventPlatformStreamDataSource;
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
      type: "EventPlatformStreamDataSource",
      required: true,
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
    return EventsPlatformListStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
