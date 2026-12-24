/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SloListQueryDisplayMode } from "./SloListQueryDisplayMode";
import { SloListQueryRollup } from "./SloListQueryRollup";
import { SortPair } from "./SortPair";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Slo List Query.
 */
export class SloListQuery {
  /**
   * Slo List Query Display Mode.
   */
  "displayMode"?: SloListQueryDisplayMode;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * Slo List Query Rollup.
   */
  "rollup"?: SloListQueryRollup;
  /**
   * Sorting configuration for the results.
   */
  "sort"?: Array<SortPair>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    displayMode: {
      baseName: "display_mode",
      type: "SloListQueryDisplayMode",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    rollup: {
      baseName: "rollup",
      type: "SloListQueryRollup",
    },
    sort: {
      baseName: "sort",
      type: "Array<SortPair>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SloListQuery.attributeTypeMap;
  }

  public constructor() {}
}
