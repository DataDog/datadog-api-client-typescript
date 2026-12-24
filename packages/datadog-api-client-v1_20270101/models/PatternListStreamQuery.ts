/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPatternGroupBy } from "./EventPatternGroupBy";
import { EventsCalculatedField } from "./EventsCalculatedField";
import { ListStreamSort } from "./ListStreamSort";
import { PatternListStreamDataSource } from "./PatternListStreamDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query type for the events pattern list query — mirrors LogsPatternStreamQuery but routes to the events track
 */
export class PatternListStreamQuery {
  /**
   * Optional computed fields derived from raw event attributes, evaluated at query time
   */
  "calculatedFields"?: Array<EventsCalculatedField>;
  /**
   * Determines the value to cluster events into patterns on. Default value is 'message' but this field can be any attribute of an event
   */
  "clusteringPatternFieldPath"?: string;
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Data source for pattern-clustered list stream queries.
   */
  "dataSource": PatternListStreamDataSource;
  /**
   * Facet fields to group pattern results by, producing one row per unique facet combination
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
      type: "PatternListStreamDataSource",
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
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return PatternListStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
