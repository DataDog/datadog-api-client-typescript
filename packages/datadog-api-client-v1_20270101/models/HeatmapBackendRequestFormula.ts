/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionQueryDefinition } from "./FormulaAndFunctionQueryDefinition";
import { FormulaAndFunctionResponseFormatTimeseries } from "./FormulaAndFunctionResponseFormatTimeseries";
import { RequestStyle } from "./RequestStyle";
import { WidgetFormula } from "./WidgetFormula";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatmap Backend Request Formula.
 */
export class HeatmapBackendRequestFormula {
  /**
   * List of formulas that operate on queries.
   */
  "formulas"?: Array<WidgetFormula>;
  /**
   * Array of formula queries, used in the formulas request to run multiple queries before operating on their results
   */
  "queries": Array<FormulaAndFunctionQueryDefinition>;
  /**
   * Timeseries response format discriminator.
   */
  "responseFormat": FormulaAndFunctionResponseFormatTimeseries;
  /**
   * Request Style.
   */
  "style"?: RequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    formulas: {
      baseName: "formulas",
      type: "Array<WidgetFormula>",
    },
    queries: {
      baseName: "queries",
      type: "Array<FormulaAndFunctionQueryDefinition>",
      required: true,
    },
    responseFormat: {
      baseName: "response_format",
      type: "FormulaAndFunctionResponseFormatTimeseries",
      required: true,
    },
    style: {
      baseName: "style",
      type: "RequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatmapBackendRequestFormula.attributeTypeMap;
  }

  public constructor() {}
}
