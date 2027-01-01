/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConditionalFormats } from "./ConditionalFormats";
import { TableFormulaVariant2CellDisplayMode } from "./TableFormulaVariant2CellDisplayMode";
import { TableTrendCellDisplayModeOptions } from "./TableTrendCellDisplayModeOptions";
import { WidgetFormulaLimit } from "./WidgetFormulaLimit";
import { WidgetFormulaStyle } from "./WidgetFormulaStyle";
import { WidgetNumberFormat } from "./WidgetNumberFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Table Formula Variant2.
 */
export class TableFormulaVariant2 {
  /**
   * Optional human-readable display alias.
   */
  "alias"?: string;
  /**
   * Table Formula Variant2 Cell Display Mode.
   */
  "cellDisplayMode": TableFormulaVariant2CellDisplayMode;
  /**
   * Table Trend Cell Display Mode Options.
   */
  "cellDisplayModeOptions"?: TableTrendCellDisplayModeOptions;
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
      type: "TableFormulaVariant2CellDisplayMode",
      required: true,
    },
    cellDisplayModeOptions: {
      baseName: "cell_display_mode_options",
      type: "TableTrendCellDisplayModeOptions",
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
    return TableFormulaVariant2.attributeTypeMap;
  }

  public constructor() {}
}
