/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TreeWidgetPalette } from "./TreeWidgetPalette";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Treemap Request Style.
 */
export class TreemapRequestStyle {
  /**
   * Color palette for treemap and sunburst widgets.
   */
  "palette"?: TreeWidgetPalette;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    palette: {
      baseName: "palette",
      type: "TreeWidgetPalette",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TreemapRequestStyle.attributeTypeMap;
  }

  public constructor() {}
}
