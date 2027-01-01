/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WidgetNewFixedSpanType } from "./WidgetNewFixedSpanType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Widget Time Fixed.
 */
export class WidgetTimeFixed {
  /**
   * Start of the time range.
   */
  "from": number;
  /**
   * Hide incomplete cost data.
   */
  "hideIncompleteCostData"?: boolean;
  /**
   * End of the time range.
   */
  "to": number;
  /**
   * Fixed time span type discriminator.
   */
  "type": WidgetNewFixedSpanType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    from: {
      baseName: "from",
      type: "number",
      required: true,
      format: "double",
    },
    hideIncompleteCostData: {
      baseName: "hide_incomplete_cost_data",
      type: "boolean",
    },
    to: {
      baseName: "to",
      type: "number",
      required: true,
      format: "double",
    },
    type: {
      baseName: "type",
      type: "WidgetNewFixedSpanType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WidgetTimeFixed.attributeTypeMap;
  }

  public constructor() {}
}
