/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScaleType } from "./ScaleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Y-axis controls for the widget.
 */
export class HeatMapWidgetDefinitionYaxis {
  /**
   * Include zero on the axis.
   */
  "includeZero"?: boolean;
  /**
   * The label of the axis to display on the graph. Only usable on Scatterplot Widgets.
   */
  "label"?: string;
  /**
   * Specifies maximum numeric value to show on the axis. Defaults to `auto`.
   */
  "max"?: string;
  /**
   * Specifies minimum numeric value to show on the axis. Defaults to `auto`.
   */
  "min"?: string;
  /**
   * Num buckets.
   */
  "numBuckets"?: number;
  /**
   * Scale Type.
   */
  "scale"?: ScaleType;
  /**
   * Whether to display the unit.
   */
  "showUnit"?: boolean;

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
      type: "string",
    },
    min: {
      baseName: "min",
      type: "string",
    },
    numBuckets: {
      baseName: "num_buckets",
      type: "number",
      format: "double",
    },
    scale: {
      baseName: "scale",
      type: "ScaleType",
    },
    showUnit: {
      baseName: "show_unit",
      type: "boolean",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatMapWidgetDefinitionYaxis.attributeTypeMap;
  }

  public constructor() {}
}
