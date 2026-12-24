/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsContext } from "./EventsContext";
import { FormulaSemanticMode } from "./FormulaSemanticMode";
import { ListStreamSort } from "./ListStreamSort";
import { StorageType } from "./StorageType";
import { TraceStreamQueryDataSource } from "./TraceStreamQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Trace Stream Query.
 */
export class TraceStreamQuery {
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
  "dataSource": TraceStreamQueryDataSource;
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
   * Semantic mode for metrics queries.
   * - `native`: Only include data matching the metric name specified in the query.
   * - `combined`: Include data for the named metric as well as equivalent metrics from other naming schemes (such as OpenTelemetry).
   */
  "semanticMode"?: FormulaSemanticMode;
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
      type: "TraceStreamQueryDataSource",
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
    semanticMode: {
      baseName: "semantic_mode",
      type: "FormulaSemanticMode",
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
    return TraceStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
