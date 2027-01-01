/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WidgetNewLiveSpanType } from "./WidgetNewLiveSpanType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Widget Time Live.
 */
export class WidgetTimeLive {
  /**
   * Hide incomplete cost data.
   */
  "hideIncompleteCostData"?: boolean;
  /**
   * Live time span type discriminator.
   */
  "type": WidgetNewLiveSpanType;
  /**
   * Unit.
   */
  "unit": string;
  /**
   * Value.
   */
  "value": number;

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
    type: {
      baseName: "type",
      type: "WidgetNewLiveSpanType",
      required: true,
    },
    unit: {
      baseName: "unit",
      type: "string",
      required: true,
    },
    value: {
      baseName: "value",
      type: "number",
      required: true,
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WidgetTimeLive.attributeTypeMap;
  }

  public constructor() {}
}
