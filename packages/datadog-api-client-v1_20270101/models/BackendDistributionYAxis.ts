/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BackendDistributionYAxisMax } from "./BackendDistributionYAxisMax";
import { BackendDistributionYAxisMin } from "./BackendDistributionYAxisMin";
import { DistributionScaleType } from "./DistributionScaleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Backend Distribution YAxis.
 */
export class BackendDistributionYAxis {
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
  "max"?: BackendDistributionYAxisMax;
  /**
   * Specifies minimum numeric value to show on the axis. Defaults to `auto`.
   */
  "min"?: BackendDistributionYAxisMin;
  /**
   * Distribution Scale Type.
   */
  "scale"?: DistributionScaleType;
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
      type: "BackendDistributionYAxisMax",
    },
    min: {
      baseName: "min",
      type: "BackendDistributionYAxisMin",
    },
    scale: {
      baseName: "scale",
      type: "DistributionScaleType",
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
    return BackendDistributionYAxis.attributeTypeMap;
  }

  public constructor() {}
}
