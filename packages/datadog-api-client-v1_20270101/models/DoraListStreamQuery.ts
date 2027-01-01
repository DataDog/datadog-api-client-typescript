/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DoraIndexes } from "./DoraIndexes";
import { DoraListStreamQueryDataSource } from "./DoraListStreamQueryDataSource";
import { ListStreamSort } from "./ListStreamSort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query for a list stream of DORA data (deployments or pull requests), used by
 * the DORA list-stream dashboard widget.
 */
export class DoraListStreamQuery {
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Data source for the query.
   */
  "dataSource": DoraListStreamQueryDataSource;
  /**
   * Which DORA dataset the widget lists. The list-stream widget uses a single
   * index: `deployment` for a deployments list or `pull_request` for a pull
   * requests list.
   */
  "indexes": Array<DoraIndexes>;
  /**
   * Search query filtering the DORA results, written in the DORA explorer
   * search syntax (the same syntax as the DORA search bar).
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
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "DoraListStreamQueryDataSource",
      required: true,
    },
    indexes: {
      baseName: "indexes",
      type: "Array<DoraIndexes>",
      required: true,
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
    return DoraListStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
