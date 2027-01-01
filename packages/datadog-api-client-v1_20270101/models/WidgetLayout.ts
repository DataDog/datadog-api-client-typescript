/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The layout for a widget on a `free` or **new dashboard layout** dashboard.
 */
export class WidgetLayout {
  /**
   * The height of the widget.
   */
  "height"?: number;
  /**
   * Whether the widget should be the first one on the second column in high density or not.
   */
  "isColumnBreak"?: boolean;
  /**
   * Optional parent container layout identifier.
   */
  "parent"?: number;
  /**
   * The width of the widget.
   */
  "width"?: number;
  /**
   * The position of the widget on the x (horizontal) axis.
   */
  "x": number;
  /**
   * The position of the widget on the y (vertical) axis.
   */
  "y": number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    height: {
      baseName: "height",
      type: "number",
      format: "double",
    },
    isColumnBreak: {
      baseName: "is_column_break",
      type: "boolean",
    },
    parent: {
      baseName: "parent",
      type: "number",
      format: "double",
    },
    width: {
      baseName: "width",
      type: "number",
      format: "double",
    },
    x: {
      baseName: "x",
      type: "number",
      required: true,
      format: "double",
    },
    y: {
      baseName: "y",
      type: "number",
      required: true,
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WidgetLayout.attributeTypeMap;
  }

  public constructor() {}
}
