/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Marker.
 */
export class Marker {
  /**
   * Combination of severity (`error`, `warning`, `ok`, or `info`) and line style (`dashed`, `solid`, or `bold`), for example `error dashed`.
   */
  "displayType"?: string;
  /**
   * From ts.
   */
  "fromTs"?: string;
  /**
   * Is hovered.
   */
  "isHovered"?: boolean;
  /**
   * Label.
   */
  "label"?: string;
  /**
   * Max.
   */
  "max"?: number;
  /**
   * Min.
   */
  "min"?: number;
  /**
   * On right yaxis.
   */
  "onRightYaxis"?: boolean;
  /**
   * '{timestamp in seconds} < t < {timestamp in seconds}'
   */
  "time"?: string;
  /**
   * To ts.
   */
  "toTs"?: string;
  /**
   * Timestamp string for a single-point marker.
   */
  "ts"?: string;
  /**
   * Type discriminator.
   */
  "type"?: string;
  /**
   * Val.
   */
  "val"?: number;
  /**
   * Target or threshold value.
   */
  "value"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    displayType: {
      baseName: "display_type",
      type: "string",
    },
    fromTs: {
      baseName: "from_ts",
      type: "string",
    },
    isHovered: {
      baseName: "is_hovered",
      type: "boolean",
    },
    label: {
      baseName: "label",
      type: "string",
    },
    max: {
      baseName: "max",
      type: "number",
      format: "double",
    },
    min: {
      baseName: "min",
      type: "number",
      format: "double",
    },
    onRightYaxis: {
      baseName: "on_right_yaxis",
      type: "boolean",
    },
    time: {
      baseName: "time",
      type: "string",
    },
    toTs: {
      baseName: "to_ts",
      type: "string",
    },
    ts: {
      baseName: "ts",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "string",
    },
    val: {
      baseName: "val",
      type: "number",
      format: "double",
    },
    value: {
      baseName: "value",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return Marker.attributeTypeMap;
  }

  public constructor() {}
}
