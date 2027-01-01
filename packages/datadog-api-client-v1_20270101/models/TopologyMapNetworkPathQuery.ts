/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TopologyMapNetworkPathQueryDataSource } from "./TopologyMapNetworkPathQueryDataSource";
import { TopologyMapNetworkPathQueryTestIdsItem } from "./TopologyMapNetworkPathQueryTestIdsItem";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Topology Map Network Path Query.
 */
export class TopologyMapNetworkPathQuery {
  /**
   * Data source for the query.
   */
  "dataSource": TopologyMapNetworkPathQueryDataSource;
  /**
   * Group bys.
   */
  "groupBys": Array<string>;
  /**
   * Latency thresholds for coloring edges by latency
   * Currently supported values are [warning, critical]
   */
  "latencyThresholds": Array<number>;
  /**
   * Events syntax query string used for topology map data fetching.
   * At read time, the topology map combines this value with a query built
   * from any pinned `test_ids`.
   */
  "queryString": string;
  /**
   * Test ids.
   */
  "testIds"?: Array<TopologyMapNetworkPathQueryTestIdsItem>;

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
      type: "TopologyMapNetworkPathQueryDataSource",
      required: true,
    },
    groupBys: {
      baseName: "group_bys",
      type: "Array<string>",
      required: true,
    },
    latencyThresholds: {
      baseName: "latency_thresholds",
      type: "Array<number>",
      required: true,
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    testIds: {
      baseName: "test_ids",
      type: "Array<TopologyMapNetworkPathQueryTestIdsItem>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TopologyMapNetworkPathQuery.attributeTypeMap;
  }

  public constructor() {}
}
