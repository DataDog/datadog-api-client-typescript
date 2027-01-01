/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GraphQuerySearchFilters } from "./GraphQuerySearchFilters";
import { GraphQuerySearchJoinKeys } from "./GraphQuerySearchJoinKeys";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Graph query search definition mapping step names to event query filter strings.
 */
export class GraphQuerySearch {
  /**
   * Expression defines the relationship of nodes using the Graph query syntax, e.g. "node1 -> node2"
   */
  "expression": string;
  /**
   * Filter configuration for graph and journey queries.
   */
  "filters"?: GraphQuerySearchFilters;
  /**
   * Join keys for graph and journey queries.
   */
  "joinKeys"?: GraphQuerySearchJoinKeys;
  /**
   * Each node contains a key-value pair, where the key is a unique identifier and the value is its corresponding data.
   */
  "nodes": { [key: string]: string };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    expression: {
      baseName: "expression",
      type: "string",
      required: true,
    },
    filters: {
      baseName: "filters",
      type: "GraphQuerySearchFilters",
    },
    joinKeys: {
      baseName: "join_keys",
      type: "GraphQuerySearchJoinKeys",
    },
    nodes: {
      baseName: "nodes",
      type: "{ [key: string]: string; }",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GraphQuerySearch.attributeTypeMap;
  }

  public constructor() {}
}
