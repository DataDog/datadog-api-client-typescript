/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { Comparator } from "./Comparator";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Threshold Formatting Rule.
 */
export class ThresholdFormattingRule {
  /**
   * Comparator.
   */
  "comparator": Comparator;
  /**
   * Custom background color (CSS/hex color string) when `palette` is `custom_bg`.
   */
  "customBgColor"?: string;
  /**
   * Custom foreground color (CSS/hex color string) when `palette` is `custom_text`.
   */
  "customFgColor"?: string;
  /**
   * Hide value.
   */
  "hideValue"?: boolean;
  /**
   * Apply a softer version of this rule's color to the table row.
   * Only checked for query_table widgets
   */
  "highlightRow"?: boolean;
  /**
   * Image url.
   */
  "imageUrl"?: string;
  /**
   * Metric from the request to correlate this conditional format with.
   */
  "metric"?: string;
  /**
   * Palette to use when this threshold rule matches.
   */
  "palette": string;
  /**
   * Value.
   */
  "value": number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    comparator: {
      baseName: "comparator",
      type: "Comparator",
      required: true,
    },
    customBgColor: {
      baseName: "custom_bg_color",
      type: "string",
    },
    customFgColor: {
      baseName: "custom_fg_color",
      type: "string",
    },
    hideValue: {
      baseName: "hide_value",
      type: "boolean",
    },
    highlightRow: {
      baseName: "highlight_row",
      type: "boolean",
    },
    imageUrl: {
      baseName: "image_url",
      type: "string",
    },
    metric: {
      baseName: "metric",
      type: "string",
    },
    palette: {
      baseName: "palette",
      type: "string",
      required: true,
    },
    value: {
      baseName: "value",
      type: "number",
      required: true,
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ThresholdFormattingRule.attributeTypeMap;
  }

  public constructor() {}
}
