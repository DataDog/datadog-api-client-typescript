/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatgrid Legend Config.
 */
export class HeatgridLegendConfig {
  /**
   * Whether to show the auto-derived legend label above the legend bar. Defaults to true.
   */
  "showCaption"?: boolean;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    showCaption: {
      baseName: "show_caption",
      type: "boolean",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatgridLegendConfig.attributeTypeMap;
  }

  public constructor() {}
}
