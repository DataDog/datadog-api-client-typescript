/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsCalculatedField } from "./EventsCalculatedField";
import { ListStreamSort } from "./ListStreamSort";
import { LogsTransactionCompute } from "./LogsTransactionCompute";
import { LogsTransactionGroupBy } from "./LogsTransactionGroupBy";
import { LogsTransactionStreamQueryDataSource } from "./LogsTransactionStreamQueryDataSource";
import { LogsTransactionStreamQueryVersion } from "./LogsTransactionStreamQueryVersion";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Logs Transaction Stream Query.
 */
export class LogsTransactionStreamQuery {
  /**
   * Calculated fields derived from event attributes.
   */
  "calculatedFields"?: Array<EventsCalculatedField>;
  /**
   * Compute configuration for the List Stream Widget. Compute can be used only with the logs_transaction_stream (from 1 to 5 items) list stream source.
   */
  "compute"?: Array<LogsTransactionCompute>;
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Data source for the query.
   */
  "dataSource": LogsTransactionStreamQueryDataSource;
  /**
   * End query string.
   */
  "endQueryString"?: string;
  /**
   * Optional single-element group-by configuration for logs transaction streams.
   */
  "groupBy"?: [LogsTransactionGroupBy];
  /**
   * List of indexes to query.
   */
  "indexes"?: Array<string>;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * List Stream Sort.
   */
  "sort"?: ListStreamSort;
  /**
   * Start query string.
   */
  "startQueryString"?: string;
  /**
   * Storage Type.
   */
  "storage"?: StorageType;
  /**
   * Logs Transaction Stream Query Version.
   */
  "version"?: LogsTransactionStreamQueryVersion;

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
    compute: {
      baseName: "compute",
      type: "Array<LogsTransactionCompute>",
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "LogsTransactionStreamQueryDataSource",
      required: true,
    },
    endQueryString: {
      baseName: "end_query_string",
      type: "string",
    },
    groupBy: {
      baseName: "group_by",
      type: "[LogsTransactionGroupBy]",
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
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
    startQueryString: {
      baseName: "start_query_string",
      type: "string",
    },
    storage: {
      baseName: "storage",
      type: "StorageType",
    },
    version: {
      baseName: "version",
      type: "LogsTransactionStreamQueryVersion",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LogsTransactionStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
