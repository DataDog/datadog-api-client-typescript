/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TextFormatReplace } from "./TextFormatReplace";
import { TextMatch } from "./TextMatch";
import { ThresholdPaletteWithCustom } from "./ThresholdPaletteWithCustom";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Text replacement with optional cell and row colors.
 */
export class TextFormattingRule {
  /**
   * Custom bg color.
   */
  "customBgColor"?: string;
  /**
   * Custom fg color.
   */
  "customFgColor"?: string;
  /**
   * Highlight row.
   */
  "highlightRow"?: boolean;
  /**
   * Text Match.
   */
  "match": TextMatch;
  /**
   * Threshold Palette With Custom.
   */
  "palette"?: ThresholdPaletteWithCustom;
  /**
   * Text replacement rule for widget labels.
   */
  "replace"?: TextFormatReplace;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    customBgColor: {
      baseName: "custom_bg_color",
      type: "string",
    },
    customFgColor: {
      baseName: "custom_fg_color",
      type: "string",
    },
    highlightRow: {
      baseName: "highlight_row",
      type: "boolean",
    },
    match: {
      baseName: "match",
      type: "TextMatch",
      required: true,
    },
    palette: {
      baseName: "palette",
      type: "ThresholdPaletteWithCustom",
    },
    replace: {
      baseName: "replace",
      type: "TextFormatReplace",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TextFormattingRule.attributeTypeMap;
  }

  public constructor() {}
}
