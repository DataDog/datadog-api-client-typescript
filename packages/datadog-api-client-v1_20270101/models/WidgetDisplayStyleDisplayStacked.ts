/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WidgetDisplayStyleDisplayStackedLegend } from "./WidgetDisplayStyleDisplayStackedLegend";
import { WidgetDisplayStyleDisplayStackedType } from "./WidgetDisplayStyleDisplayStackedType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Widget Display Style Display Stacked.
 */
export class WidgetDisplayStyleDisplayStacked {
  /**
   * Widget Display Style Display Stacked Legend.
   */
  "legend"?: WidgetDisplayStyleDisplayStackedLegend;
  /**
   * Type discriminator.
   */
  "type": WidgetDisplayStyleDisplayStackedType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    legend: {
      baseName: "legend",
      type: "WidgetDisplayStyleDisplayStackedLegend",
    },
    type: {
      baseName: "type",
      type: "WidgetDisplayStyleDisplayStackedType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WidgetDisplayStyleDisplayStacked.attributeTypeMap;
  }

  public constructor() {}
}
