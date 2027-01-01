/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapNodeDimension } from "./CustomTopologyMapNodeDimension";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Custom Topology Map Projection Dimensions Item.
 */
export class CustomTopologyMapProjectionDimensionsItem {
  /**
   * Column configuration.
   */
  "column": string;
  /**
   * Slot in the node where the value will go.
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
   * All dimensions must be unique.
   *
   * If several dataset rows project onto the same (non-id) dimension, the last
   * non-null value wins.
   */
  "dimension": CustomTopologyMapNodeDimension;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    column: {
      baseName: "column",
      type: "string",
      required: true,
    },
    dimension: {
      baseName: "dimension",
      type: "CustomTopologyMapNodeDimension",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CustomTopologyMapProjectionDimensionsItem.attributeTypeMap;
  }

  public constructor() {}
}
