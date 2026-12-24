/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPatternGroupBy } from "./EventPatternGroupBy";
import { EventsCalculatedField } from "./EventsCalculatedField";
import { ListStreamSort } from "./ListStreamSort";
import { LogsPatternStreamQueryDataSource } from "./LogsPatternStreamQueryDataSource";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Logs Pattern Stream Query.
 */
export class LogsPatternStreamQuery {
  /**
   * Calculated fields derived from event attributes.
   */
  "calculatedFields"?: Array<EventsCalculatedField>;
  /**
   * Specifies the field for logs pattern clustering. Usable only with logs_pattern_stream.
   */
  "clusteringPatternFieldPath"?: string;
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Data source for the query.
   */
  "dataSource": LogsPatternStreamQueryDataSource;
  /**
   * Group-by configuration for logs pattern streams (up to 4 items).
   */
  "groupBy"?: Array<EventPatternGroupBy>;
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
    clusteringPatternFieldPath: {
      baseName: "clustering_pattern_field_path",
      type: "string",
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "LogsPatternStreamQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<EventPatternGroupBy>",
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
    storage: {
      baseName: "storage",
      type: "StorageType",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LogsPatternStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
