/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetListQuerySort } from "./DatasetListQuerySort";
import { RelationalDataQueryDataSource } from "./RelationalDataQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Relational Data Query.
 */
export class RelationalDataQuery {
  /**
   * Table source type to query: `reference_table` for customer-managed reference tables, or `managed_resource` for Datadog-managed resource tables.
   */
  "dataSource": RelationalDataQueryDataSource;
  /**
   * A query string used to filter the table to a subset of its rows.
   * This uses the events-platform search grammar, and the filter semantics would match that of the events filter system.
   */
  "filter"?: string;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Sort configuration for dataset list queries.
   */
  "sort"?: DatasetListQuerySort;
  /**
   * Name of the table to query
   * This uses the public API schema names, check the DDSQL Editor schema side panel for the list of tables
   */
  "tableName": string;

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
      type: "RelationalDataQueryDataSource",
      required: true,
    },
    filter: {
      baseName: "filter",
      type: "string",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    sort: {
      baseName: "sort",
      type: "DatasetListQuerySort",
    },
    tableName: {
      baseName: "table_name",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RelationalDataQuery.attributeTypeMap;
  }

  public constructor() {}
}
