/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapProjectionDimensionsItem } from "./CustomTopologyMapProjectionDimensionsItem";
import { CustomTopologyMapProjectionType } from "./CustomTopologyMapProjectionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Mappings from results to nodes.
 *
 * A result is a table; each row feeds data to one node.
 *
 *     +-----------+
 *     | title     |
 *     | subtitle  |
 *     +-----------|
 *     | values[0] |
 *     | values[1] |
 *     | ...       |
 *     +-----------+
 *
 * Each 'dimension' of the projection is one of these slots in the node. (There
 * is also an 'id' dimension, to join nodes across requests.)
 *
 * Each 'column' is the data column that feeds it.
 */
export class CustomTopologyMapProjection {
  /**
   * Dimensions.
   */
  "dimensions": Array<CustomTopologyMapProjectionDimensionsItem>;
  /**
   * Type discriminator.
   */
  "type": CustomTopologyMapProjectionType;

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
      type: "Array<CustomTopologyMapProjectionDimensionsItem>",
      required: true,
    },
    type: {
      baseName: "type",
      type: "CustomTopologyMapProjectionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CustomTopologyMapProjection.attributeTypeMap;
  }

  public constructor() {}
}
