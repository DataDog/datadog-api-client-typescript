/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CaseCompute } from "./CaseCompute";
import { CaseGroupBy } from "./CaseGroupBy";
import { FormulaCaseQueryDataSource } from "./FormulaCaseQueryDataSource";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Case Query.
 */
export class FormulaCaseQuery {
  /**
   * Case Compute.
   */
  "compute": CaseCompute;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaCaseQueryDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<CaseGroupBy>;
  /**
   * only used if group_by is defined, limit on the number of groups returned,
   */
  "limit"?: number;
  /**
   * variable name that will be used in formula
   */
  "name": string;
  /**
   * Query filter.
   */
  "queryFilter": string;
  /**
   * Query Sort Order.
   */
  "sort"?: QuerySortOrder;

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
      type: "CaseCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaCaseQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<CaseGroupBy>",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    queryFilter: {
      baseName: "query_filter",
      type: "string",
      required: true,
    },
    sort: {
      baseName: "sort",
      type: "QuerySortOrder",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaCaseQuery.attributeTypeMap;
  }

  public constructor() {}
}
