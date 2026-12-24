/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScatterplotProjectionDimensionsItem } from "./ScatterplotProjectionDimensionsItem";
import { ScatterplotProjectionType } from "./ScatterplotProjectionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Determines the mapping of dataset dimensions to a scatterplot dimension.
 *
 * For example:
 *  type: 'scatterplot',
 *  dimensions: [
 *      {column: 'service', dimension: 'group'},
 *      {column: 'rows_count', dimension: 'x'},
 *      {column: 'queryDuration', dimension: 'y'},
 *  ]
 */
export class ScatterplotProjection {
  /**
   * Dimensions.
   */
  "dimensions": Array<ScatterplotProjectionDimensionsItem>;
  /**
   * Type discriminator.
   */
  "type": ScatterplotProjectionType;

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
      type: "Array<ScatterplotProjectionDimensionsItem>",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ScatterplotProjectionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ScatterplotProjection.attributeTypeMap;
  }

  public constructor() {}
}
