/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatmap XAxis.
 */
export class HeatmapXAxis {
  /**
   * Number of time buckets to target,
   * This is currently only applicable for distribution of points.
   * (Group distributions use the rollup modifier)
   */
  "numBuckets"?: number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    numBuckets: {
      baseName: "num_buckets",
      type: "number",
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatmapXAxis.attributeTypeMap;
  }

  public constructor() {}
}
