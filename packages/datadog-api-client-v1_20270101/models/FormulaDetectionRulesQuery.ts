/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionEventQueryDefinitionCompute } from "./FormulaAndFunctionEventQueryDefinitionCompute";
import { FormulaAndFunctionEventQueryDefinitionSearch } from "../../datadog-api-client-v1/models/FormulaAndFunctionEventQueryDefinitionSearch";
import { FormulaAndFunctionEventQueryGroupByConfig } from "./FormulaAndFunctionEventQueryGroupByConfig";
import { FormulaDetectionRulesQueryDataSource } from "./FormulaDetectionRulesQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Detection Rules Query.
 */
export class FormulaDetectionRulesQuery {
  /**
   * Formula And Function Event Query Definition Compute.
   */
  "compute": FormulaAndFunctionEventQueryDefinitionCompute;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaDetectionRulesQueryDataSource;
  /**
   * Formula And Function Event Query Group By Config.
   */
  "groupBy"?: FormulaAndFunctionEventQueryGroupByConfig;
  /**
   * the variable name that will be used in a formula
   */
  "name": string;
  /**
   * Search query configuration for events-platform queries.
   */
  "search": FormulaAndFunctionEventQueryDefinitionSearch;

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
      type: "FormulaDetectionRulesQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "FormulaAndFunctionEventQueryGroupByConfig",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    search: {
      baseName: "search",
      type: "FormulaAndFunctionEventQueryDefinitionSearch",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaDetectionRulesQuery.attributeTypeMap;
  }

  public constructor() {}
}
