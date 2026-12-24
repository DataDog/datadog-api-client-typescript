/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CompositeReferentialDataQueryComputeItem } from "./CompositeReferentialDataQueryComputeItem";
import { CompositeReferentialDataQueryDataSource } from "./CompositeReferentialDataQueryDataSource";
import { ListColumn } from "./ListColumn";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query a reference table for rows with optional aggregation.
 */
export class CompositeReferentialDataQuery {
  /**
   * columns to select from the table. The default when nothing is specified is 'SELECT *'
   */
  "columns"?: Array<ListColumn>;
  /**
   * Aggregation computation configuration.
   */
  "compute"?: Array<CompositeReferentialDataQueryComputeItem>;
  /**
   * Data source for the query.
   */
  "dataSource": CompositeReferentialDataQueryDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<string>;
  /**
   * Name for this query when used in formulas
   */
  "name": string;
  /**
   * A query string used to filter the table to a subset of its rows.
   * This string would use the events-platform search grammar and the filter semantics would match that of the events filter system.
   */
  "queryFilter"?: string;
  /**
   * Table name.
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
    columns: {
      baseName: "columns",
      type: "Array<ListColumn>",
    },
    compute: {
      baseName: "compute",
      type: "Array<CompositeReferentialDataQueryComputeItem>",
    },
    dataSource: {
      baseName: "data_source",
      type: "CompositeReferentialDataQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    queryFilter: {
      baseName: "query_filter",
      type: "string",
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
    return CompositeReferentialDataQuery.attributeTypeMap;
  }

  public constructor() {}
}
