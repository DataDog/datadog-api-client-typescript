/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DoraIndexes } from "./DoraIndexes";
import { FormulaAndFunctionEventQueryDefinitionCompute } from "./FormulaAndFunctionEventQueryDefinitionCompute";
import { FormulaAndFunctionEventQueryDefinitionSearch } from "../../datadog-api-client-v1/models/FormulaAndFunctionEventQueryDefinitionSearch";
import { FormulaAndFunctionEventQueryGroupBy } from "./FormulaAndFunctionEventQueryGroupBy";
import { FormulaDoraQueryDataSource } from "./FormulaDoraQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Dora Query.
 */
export class FormulaDoraQuery {
  /**
   * Formula And Function Event Query Definition Compute.
   */
  "compute": FormulaAndFunctionEventQueryDefinitionCompute;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaDoraQueryDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<FormulaAndFunctionEventQueryGroupBy>;
  /**
   * List of indexes to query.
   */
  "indexes": [DoraIndexes];
  /**
   * the variable name that will be used in a formula
   */
  "name": string;
  /**
   * Search query configuration for events-platform queries.
   */
  "search"?: FormulaAndFunctionEventQueryDefinitionSearch;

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
      type: "FormulaAndFunctionEventQueryDefinitionCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaDoraQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<FormulaAndFunctionEventQueryGroupBy>",
    },
    indexes: {
      baseName: "indexes",
      type: "[DoraIndexes]",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    search: {
      baseName: "search",
      type: "FormulaAndFunctionEventQueryDefinitionSearch",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaDoraQuery.attributeTypeMap;
  }

  public constructor() {}
}
