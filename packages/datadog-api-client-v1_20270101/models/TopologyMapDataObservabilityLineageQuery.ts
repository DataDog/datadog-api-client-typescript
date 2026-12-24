/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TopologyMapDataObservabilityLineageQueryDataSource } from "./TopologyMapDataObservabilityLineageQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Topology Map Data Observability Lineage Query.
 */
export class TopologyMapDataObservabilityLineageQuery {
  /**
   * Data source for the query.
   */
  "dataSource": TopologyMapDataObservabilityLineageQueryDataSource;
  /**
   * Max number of downstream hops to render from the anchor. Undefined falls back to the default limit (10 currently).
   */
  "downstreamDepth"?: number;
  /**
   * List of platform/node-type identifiers to hide on the topology map (for example, `"snowflake/database_table"` or `"dbt/dbt_model"`). When omitted, no node types are hidden.
   */
  "hiddenPlatformsFilter"?: Array<string>;
  /**
   * Query string for filtering and anchoring lineage graph nodes.
   */
  "queryString": string;
  /**
   * Node-type schema IDs selected via the Group by control. Undefined means defaults derived from the hierarchy.
   */
  "selectedNodeTypes"?: Array<string>;
  /**
   * Max number of upstream hops to render from the anchor. Undefined falls back to the default limit (10 currently).
   */
  "upstreamDepth"?: number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    dataSource: {
      baseName: "data_source",
      type: "TopologyMapDataObservabilityLineageQueryDataSource",
      required: true,
    },
    downstreamDepth: {
      baseName: "downstream_depth",
      type: "number",
      format: "double",
    },
    hiddenPlatformsFilter: {
      baseName: "hidden_platforms_filter",
      type: "Array<string>",
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    selectedNodeTypes: {
      baseName: "selected_node_types",
      type: "Array<string>",
    },
    upstreamDepth: {
      baseName: "upstream_depth",
      type: "number",
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TopologyMapDataObservabilityLineageQuery.attributeTypeMap;
  }

  public constructor() {}
}
