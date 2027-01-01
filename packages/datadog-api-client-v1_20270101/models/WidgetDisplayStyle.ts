/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WidgetDisplayStyleDisplay } from "./WidgetDisplayStyleDisplay";
import { WidgetDisplayStyleScaling } from "./WidgetDisplayStyleScaling";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Visual style configuration for bar chart and toplist widgets.
 */
export class WidgetDisplayStyle {
  /**
   * Widget Display Style Display.
   */
  "display"?: WidgetDisplayStyleDisplay;
  /**
   * Palette.
   */
  "palette"?: string;
  /**
   * Widget Display Style Scaling.
   */
  "scaling"?: WidgetDisplayStyleScaling;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    display: {
      baseName: "display",
      type: "WidgetDisplayStyleDisplay",
    },
    palette: {
      baseName: "palette",
      type: "string",
    },
    scaling: {
      baseName: "scaling",
      type: "WidgetDisplayStyleScaling",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WidgetDisplayStyle.attributeTypeMap;
  }

  public constructor() {}
}
