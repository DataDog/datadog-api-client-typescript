/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BaseProductAnalyticsQuery } from "./BaseProductAnalyticsQuery";
import { GraphQuerySearchFilters } from "./GraphQuerySearchFilters";
import { GraphQuerySearchJoinKeys } from "./GraphQuerySearchJoinKeys";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * User Journey Search.
 */
export class UserJourneySearch {
  /**
   * Expression.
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
   * node_objects - each node represents a step; key is a unique identifier of step and value is its corresponding data
   */
  "nodeObjects": { [key: string]: BaseProductAnalyticsQuery };
  /**
   * Step aliases.
   */
  "stepAliases"?: { [key: string]: string };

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
    nodeObjects: {
      baseName: "node_objects",
      type: "{ [key: string]: BaseProductAnalyticsQuery; }",
      required: true,
    },
    stepAliases: {
      baseName: "step_aliases",
      type: "{ [key: string]: string; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return UserJourneySearch.attributeTypeMap;
  }

  public constructor() {}
}
