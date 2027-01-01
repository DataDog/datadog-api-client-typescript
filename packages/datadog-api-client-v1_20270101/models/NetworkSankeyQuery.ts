/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { NetworkSankeyQueryCompute } from "./NetworkSankeyQueryCompute";
import { NetworkSankeyQueryDataSource } from "./NetworkSankeyQueryDataSource";
import { NetworkSankeyQueryMode } from "./NetworkSankeyQueryMode";
import { NetworkSankeyQuerySort } from "./NetworkSankeyQuerySort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Network Sankey Query.
 */
export class NetworkSankeyQuery {
  /**
   * Aggregation computation configuration.
   */
  "compute"?: NetworkSankeyQueryCompute;
  /**
   * Network data sources, used in NDM and CNM products respectively
   */
  "dataSource": NetworkSankeyQueryDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy": Array<string>;
  /**
   * Limit.
   */
  "limit": number;
  /**
   * Display or operating mode.
   */
  "mode": NetworkSankeyQueryMode;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * Should exclude missing.
   */
  "shouldExcludeMissing"?: boolean;
  /**
   * Sorting configuration for the results.
   */
  "sort"?: NetworkSankeyQuerySort;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    compute: {
      baseName: "compute",
      type: "NetworkSankeyQueryCompute",
    },
    dataSource: {
      baseName: "data_source",
      type: "NetworkSankeyQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<string>",
      required: true,
    },
    limit: {
      baseName: "limit",
      type: "number",
      required: true,
      format: "double",
    },
    mode: {
      baseName: "mode",
      type: "NetworkSankeyQueryMode",
      required: true,
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    shouldExcludeMissing: {
      baseName: "should_exclude_missing",
      type: "boolean",
    },
    sort: {
      baseName: "sort",
      type: "NetworkSankeyQuerySort",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return NetworkSankeyQuery.attributeTypeMap;
  }

  public constructor() {}
}
