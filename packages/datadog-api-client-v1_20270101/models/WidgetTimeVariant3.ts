/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WidgetCalendarAlignedSpanType } from "./WidgetCalendarAlignedSpanType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Widget Time Variant3.
 */
export class WidgetTimeVariant3 {
  /**
   * Hide incomplete cost data.
   */
  "hideIncompleteCostData"?: boolean;
  /**
   * Offset.
   */
  "offset": number;
  /**
   * Calendar-aligned time span type discriminator.
   */
  "type": WidgetCalendarAlignedSpanType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    hideIncompleteCostData: {
      baseName: "hide_incomplete_cost_data",
      type: "boolean",
    },
    offset: {
      baseName: "offset",
      type: "number",
      required: true,
      format: "double",
    },
    type: {
      baseName: "type",
      type: "WidgetCalendarAlignedSpanType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WidgetTimeVariant3.attributeTypeMap;
  }

  public constructor() {}
}
