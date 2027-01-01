/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsCalculatedField } from "./EventsCalculatedField";
import { EventsContext } from "./EventsContext";
import { EventsDataExtraction } from "./EventsDataExtraction";
import { ListStreamSort } from "./ListStreamSort";
import { LogsStreamQueryDataSource } from "./LogsStreamQueryDataSource";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Logs Stream Query.
 */
export class LogsStreamQuery {
  /**
   * Calculated fields derived from event attributes.
   */
  "calculatedFields"?: Array<EventsCalculatedField>;
  /**
   * Used to support view-in-context on the events stream
   */
  "context"?: EventsContext;
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Data source for the query.
   */
  "dataSource": LogsStreamQueryDataSource;
  /**
   * Extractions.
   */
  "extractions"?: Array<EventsDataExtraction>;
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
    calculatedFields: {
      baseName: "calculated_fields",
      type: "Array<EventsCalculatedField>",
    },
    context: {
      baseName: "context",
      type: "EventsContext",
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "LogsStreamQueryDataSource",
      required: true,
    },
    extractions: {
      baseName: "extractions",
      type: "Array<EventsDataExtraction>",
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
    return LogsStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
