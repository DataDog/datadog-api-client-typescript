/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScaleType } from "./ScaleType";
import { TimeseriesStackMode } from "./TimeseriesStackMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Backend Timeseries Axis Definition.
 */
export class BackendTimeseriesAxisDefinition {
  /**
   * Include zero on the axis.
   */
  "includeZero"?: boolean;
  /**
   * Label.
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
   * Scale Type.
   */
  "scale"?: ScaleType;
  /**
   * Whether to display the unit.
   */
  "showUnit"?: boolean;
  /**
   * Timeseries Stack Mode.
   */
  "stack"?: TimeseriesStackMode;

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
    scale: {
      baseName: "scale",
      type: "ScaleType",
    },
    showUnit: {
      baseName: "show_unit",
      type: "boolean",
    },
    stack: {
      baseName: "stack",
      type: "TimeseriesStackMode",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return BackendTimeseriesAxisDefinition.attributeTypeMap;
  }

  public constructor() {}
}
