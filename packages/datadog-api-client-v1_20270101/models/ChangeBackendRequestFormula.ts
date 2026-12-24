/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ChangeTypeOptions } from "./ChangeTypeOptions";
import { FormulaAndFunctionQueryDefinition } from "./FormulaAndFunctionQueryDefinition";
import { FormulaAndFunctionResponseFormatScalar } from "./FormulaAndFunctionResponseFormatScalar";
import { OrderByOptions } from "./OrderByOptions";
import { QuerySortOrder } from "./QuerySortOrder";
import { ScalarFormulaSort } from "./ScalarFormulaSort";
import { WidgetFormula } from "./WidgetFormula";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Change Backend Request Formula.
 */
export class ChangeBackendRequestFormula {
  /**
   * Change Type Options.
   */
  "changeType"?: ChangeTypeOptions;
  /**
   * List of formulas that operate on queries.
   */
  "formulas"?: Array<WidgetFormula>;
  /**
   * Increase good.
   */
  "increaseGood"?: boolean;
  /**
   * Limits the number of rows shown in the Change widget's table UI.
   * This is applied after all the change calculations done in the widget code
   * unlike any query or request-level limits.
   */
  "limit"?: number;
  /**
   * Order By Options.
   */
  "orderBy"?: OrderByOptions;
  /**
   * Query Sort Order.
   */
  "orderDir"?: QuerySortOrder;
  /**
   * Array of formula queries, used in the formulas request to run multiple queries before operating on their results
   */
  "queries": Array<FormulaAndFunctionQueryDefinition>;
  /**
   * Scalar response format discriminator.
   */
  "responseFormat": FormulaAndFunctionResponseFormatScalar;
  /**
   * Show present.
   */
  "showPresent"?: boolean;
  /**
   * Scalar Formula Sort.
   */
  "sort"?: ScalarFormulaSort;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    changeType: {
      baseName: "change_type",
      type: "ChangeTypeOptions",
    },
    formulas: {
      baseName: "formulas",
      type: "Array<WidgetFormula>",
    },
    increaseGood: {
      baseName: "increase_good",
      type: "boolean",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    orderBy: {
      baseName: "order_by",
      type: "OrderByOptions",
    },
    orderDir: {
      baseName: "order_dir",
      type: "QuerySortOrder",
    },
    queries: {
      baseName: "queries",
      type: "Array<FormulaAndFunctionQueryDefinition>",
      required: true,
    },
    responseFormat: {
      baseName: "response_format",
      type: "FormulaAndFunctionResponseFormatScalar",
      required: true,
    },
    showPresent: {
      baseName: "show_present",
      type: "boolean",
    },
    sort: {
      baseName: "sort",
      type: "ScalarFormulaSort",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ChangeBackendRequestFormula.attributeTypeMap;
  }

  public constructor() {}
}
