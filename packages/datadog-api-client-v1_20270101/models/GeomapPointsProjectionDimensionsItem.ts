/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapPointsProjectionDimensionsItemDimension } from "./GeomapPointsProjectionDimensionsItemDimension";
import { WidgetNumberFormat } from "./WidgetNumberFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Geomap Points Projection Dimensions Item.
 */
export class GeomapPointsProjectionDimensionsItem {
  /**
   * Optional human-readable display alias.
   */
  "alias"?: string;
  /**
   * Column configuration.
   */
  "column": string;
  /**
   * Geomap Points Projection Dimensions Item Dimension.
   */
  "dimension": GeomapPointsProjectionDimensionsItemDimension;
  /**
   * Widget Number Format.
   */
  "numberFormat"?: WidgetNumberFormat;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    alias: {
      baseName: "alias",
      type: "string",
    },
    column: {
      baseName: "column",
      type: "string",
      required: true,
    },
    dimension: {
      baseName: "dimension",
      type: "GeomapPointsProjectionDimensionsItemDimension",
      required: true,
    },
    numberFormat: {
      baseName: "number_format",
      type: "WidgetNumberFormat",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GeomapPointsProjectionDimensionsItem.attributeTypeMap;
  }

  public constructor() {}
}
