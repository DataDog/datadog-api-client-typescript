/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AxisBound } from "./AxisBound";
import { DistributionScaleType } from "./DistributionScaleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Axis configuration for the x-axis of a distribution widget
 * Since a distribution widget x-axis shows a scale of values, the options are slightly different than normal y-axes
 */
export class DistributionXAxis {
  /**
   * Include zero on the axis.
   */
  "includeZero"?: boolean;
  /**
   * Axis bound value: a numeric bound, numeric string, or "auto".
   */
  "max"?: AxisBound;
  /**
   * Axis bound value: a numeric bound, numeric string, or "auto".
   */
  "min"?: AxisBound;
  /**
   * Number of value buckets to target, aka the resolution of the value bins
   */
  "numBuckets"?: number;
  /**
   * Distribution Scale Type.
   */
  "scale"?: DistributionScaleType;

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
    max: {
      baseName: "max",
      type: "AxisBound",
    },
    min: {
      baseName: "min",
      type: "AxisBound",
    },
    numBuckets: {
      baseName: "num_buckets",
      type: "number",
      format: "double",
    },
    scale: {
      baseName: "scale",
      type: "DistributionScaleType",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DistributionXAxis.attributeTypeMap;
  }

  public constructor() {}
}
