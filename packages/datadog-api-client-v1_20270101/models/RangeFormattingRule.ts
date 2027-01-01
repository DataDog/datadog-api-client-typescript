/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RangeFormattingRuleType } from "./RangeFormattingRuleType";
import { RangePalette } from "./RangePalette";
import { ScaleType } from "./ScaleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A rule that formats values according to where they fall on a range or scale
 *
 * For example, can be used to implement a color scale whose shade is based on the data value's position along the scale
 */
export class RangeFormattingRule {
  /**
   * Max.
   */
  "max"?: number;
  /**
   * Min.
   */
  "min"?: number;
  /**
   * Range Palette.
   */
  "palette": RangePalette;
  /**
   * Whether to reverse the color palette scale, making high values get mapped to the low end of the scale
   */
  "reverse"?: boolean;
  /**
   * Scale Type.
   */
  "scale"?: ScaleType;
  /**
   * Type discriminator.
   */
  "type": RangeFormattingRuleType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    max: {
      baseName: "max",
      type: "number",
      format: "double",
    },
    min: {
      baseName: "min",
      type: "number",
      format: "double",
    },
    palette: {
      baseName: "palette",
      type: "RangePalette",
      required: true,
    },
    reverse: {
      baseName: "reverse",
      type: "boolean",
    },
    scale: {
      baseName: "scale",
      type: "ScaleType",
    },
    type: {
      baseName: "type",
      type: "RangeFormattingRuleType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RangeFormattingRule.attributeTypeMap;
  }

  public constructor() {}
}
