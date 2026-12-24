/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConditionalFormats } from "./ConditionalFormats";
import { TableFormulaFormulaCellDisplayMode } from "./TableFormulaFormulaCellDisplayMode";
import { WidgetFormulaLimit } from "./WidgetFormulaLimit";
import { WidgetFormulaStyle } from "./WidgetFormulaStyle";
import { WidgetNumberFormat } from "./WidgetNumberFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Table Formula Formula.
 */
export class TableFormulaFormula {
  /**
   * Optional human-readable display alias.
   */
  "alias"?: string;
  /**
   * Table Formula Formula Cell Display Mode.
   */
  "cellDisplayMode"?: TableFormulaFormulaCellDisplayMode;
  /**
   * Cell display mode options.
   */
  "cellDisplayModeOptions"?: any;
  /**
   * Conditional formatting rules: either a list of threshold rules or a single range formatting rule.
   */
  "conditionalFormats"?: ConditionalFormats;
  /**
   * String expression built from queries, formulas, and functions.
   */
  "formula": string;
  /**
   * Options for limiting results returned.
   */
  "limit"?: WidgetFormulaLimit;
  /**
   * Widget Number Format.
   */
  "numberFormat"?: WidgetNumberFormat;
  /**
   * Widget Formula Style.
   */
  "style"?: WidgetFormulaStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    alias: {
      baseName: "alias",
      type: "string",
    },
    cellDisplayMode: {
      baseName: "cell_display_mode",
      type: "TableFormulaFormulaCellDisplayMode",
    },
    cellDisplayModeOptions: {
      baseName: "cell_display_mode_options",
      type: "any",
    },
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "ConditionalFormats",
    },
    formula: {
      baseName: "formula",
      type: "string",
      required: true,
    },
    limit: {
      baseName: "limit",
      type: "WidgetFormulaLimit",
    },
    numberFormat: {
      baseName: "number_format",
      type: "WidgetNumberFormat",
    },
    style: {
      baseName: "style",
      type: "WidgetFormulaStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TableFormulaFormula.attributeTypeMap;
  }

  public constructor() {}
}
