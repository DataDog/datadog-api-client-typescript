/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WidgetLegendTypeNone } from "./WidgetLegendTypeNone";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Sunburst Known Legend None.
 */
export class SunburstKnownLegendNone {
  /**
   * Hidden legend type discriminator.
   */
  "type": WidgetLegendTypeNone;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    type: {
      baseName: "type",
      type: "WidgetLegendTypeNone",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SunburstKnownLegendNone.attributeTypeMap;
  }

  public constructor() {}
}
