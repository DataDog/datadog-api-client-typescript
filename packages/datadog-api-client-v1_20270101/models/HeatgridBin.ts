/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatgridColor } from "./HeatgridColor";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatgrid Bin.
 */
export class HeatgridBin {
  /**
   * A color string, or two color strings for the light and dark themes, in that order.
   */
  "color": HeatgridColor;
  /**
   * User-facing name for this bin, shown in the cell tooltip. Custom source only.
   */
  "label"?: string;
  /**
   * Inclusive lower threshold for this bin's value range. Optional — if
   * omitted, the renderer auto-distributes the threshold across the data
   * range. Always omitted on bins[0], whose lower bound is effectively
   * negative infinity (it catches all values below bins[1].lower_bound).
   */
  "lowerBound"?: number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    color: {
      baseName: "color",
      type: "HeatgridColor",
      required: true,
    },
    label: {
      baseName: "label",
      type: "string",
    },
    lowerBound: {
      baseName: "lower_bound",
      type: "number",
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatgridBin.attributeTypeMap;
  }

  public constructor() {}
}
