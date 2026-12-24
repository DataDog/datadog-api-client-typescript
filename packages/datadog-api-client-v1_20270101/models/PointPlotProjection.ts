/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { PointPlotProjectionDimensionsItem } from "./PointPlotProjectionDimensionsItem";
import { PointPlotProjectionType } from "./PointPlotProjectionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Point Plot Projection.
 */
export class PointPlotProjection {
  /**
   * Dimensions.
   */
  "dimensions": Array<PointPlotProjectionDimensionsItem>;
  /**
   * Extra columns.
   */
  "extraColumns"?: Array<string>;
  /**
   * Type discriminator.
   */
  "type": PointPlotProjectionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    dimensions: {
      baseName: "dimensions",
      type: "Array<PointPlotProjectionDimensionsItem>",
      required: true,
    },
    extraColumns: {
      baseName: "extra_columns",
      type: "Array<string>",
    },
    type: {
      baseName: "type",
      type: "PointPlotProjectionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return PointPlotProjection.attributeTypeMap;
  }

  public constructor() {}
}
