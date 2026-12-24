/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetCompute } from "./DatasetCompute";
import { DatasetGroupBy } from "./DatasetGroupBy";
import { FormulaManagedResourceQueryDataSource } from "./FormulaManagedResourceQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Managed Resource Query.
 */
export class FormulaManagedResourceQuery {
  /**
   * Aggregation computation configuration.
   */
  "compute": Array<DatasetCompute>;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaManagedResourceQueryDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<DatasetGroupBy>;
  /**
   * Name.
   */
  "name": string;
  /**
   * Query filter.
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
    compute: {
      baseName: "compute",
      type: "Array<DatasetCompute>",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaManagedResourceQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<DatasetGroupBy>",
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
    return FormulaManagedResourceQuery.attributeTypeMap;
  }

  public constructor() {}
}
