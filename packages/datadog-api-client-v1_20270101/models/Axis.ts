/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AxisBound } from "./AxisBound";
import { ScaleType } from "./ScaleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Axis.
 */
export class Axis {
  /**
   * Include zero on the axis.
   */
  "includeZero"?: boolean;
  /**
   * Label.
   */
  "label"?: string;
  /**
   * Axis bound value: a numeric bound, numeric string, or "auto".
   */
  "max"?: AxisBound;
  /**
   * Axis bound value: a numeric bound, numeric string, or "auto".
   */
  "min"?: AxisBound;
  /**
   * Scale Type.
   */
  "scale"?: ScaleType;
  /**
   * Units.
   */
  "units"?: boolean;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    includeZero: {
      baseName: "include_zero",
      type: "boolean",
    },
    label: {
      baseName: "label",
      type: "string",
    },
    max: {
      baseName: "max",
      type: "AxisBound",
    },
    min: {
      baseName: "min",
      type: "AxisBound",
    },
    scale: {
      baseName: "scale",
      type: "ScaleType",
    },
    units: {
      baseName: "units",
      type: "boolean",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return Axis.attributeTypeMap;
  }

  public constructor() {}
}
