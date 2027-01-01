/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HostmapProjectionDimensionsItem } from "./HostmapProjectionDimensionsItem";
import { HostmapProjectionType } from "./HostmapProjectionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Projection for the DDSQL host map request. Maps dataset columns to map dimensions: `node` identifies the entity, repeated `group` entries define the grouping hierarchy (outermost first), and `fill`/`size` drive the tile color and size.
 */
export class HostmapProjection {
  /**
   * Dimensions.
   */
  "dimensions": Array<HostmapProjectionDimensionsItem>;
  /**
   * Type discriminator.
   */
  "type": HostmapProjectionType;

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
      type: "Array<HostmapProjectionDimensionsItem>",
      required: true,
    },
    type: {
      baseName: "type",
      type: "HostmapProjectionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HostmapProjection.attributeTypeMap;
  }

  public constructor() {}
}
