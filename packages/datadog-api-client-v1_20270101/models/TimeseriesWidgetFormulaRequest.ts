/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionQueryDefinition } from "./FormulaAndFunctionQueryDefinition";
import { FormulaAndFunctionResponseFormatTimeseries } from "./FormulaAndFunctionResponseFormatTimeseries";
import { TimeseriesRequestStyle } from "./TimeseriesRequestStyle";
import { TimeseriesWidgetExpressionAlias } from "./TimeseriesWidgetExpressionAlias";
import { WidgetDisplayType } from "./WidgetDisplayType";
import { WidgetFormula } from "./WidgetFormula";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Timeseries request using formulas and functions queries.
 */
export class TimeseriesWidgetFormulaRequest {
  /**
   * Widget Display Type.
   */
  "displayType"?: WidgetDisplayType;
  /**
   * List of formulas that operate on queries.
   */
  "formulas"?: Array<WidgetFormula>;
  /**
   * Backend Request Metadata.
   */
  "metadata"?: Array<TimeseriesWidgetExpressionAlias>;
  /**
   * On right yaxis.
   */
  "onRightYaxis"?: boolean;
  /**
   * Array of formula queries, used in the formulas request to run multiple queries before operating on their results
   */
  "queries": Array<FormulaAndFunctionQueryDefinition>;
  /**
   * Timeseries response format discriminator.
   */
  "responseFormat": FormulaAndFunctionResponseFormatTimeseries;
  /**
   * Timeseries Request Style.
   */
  "style"?: TimeseriesRequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    displayType: {
      baseName: "display_type",
      type: "WidgetDisplayType",
    },
    formulas: {
      baseName: "formulas",
      type: "Array<WidgetFormula>",
    },
    metadata: {
      baseName: "metadata",
      type: "Array<TimeseriesWidgetExpressionAlias>",
    },
    onRightYaxis: {
      baseName: "on_right_yaxis",
      type: "boolean",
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
      type: "TimeseriesRequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TimeseriesWidgetFormulaRequest.attributeTypeMap;
  }

  public constructor() {}
}
