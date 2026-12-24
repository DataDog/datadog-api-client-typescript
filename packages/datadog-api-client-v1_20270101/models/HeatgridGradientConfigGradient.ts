/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatgridColorSourceCustom } from "./HeatgridColorSourceCustom";
import { HeatgridGradientMode } from "./HeatgridGradientMode";
import { HeatgridStop } from "./HeatgridStop";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatgrid Gradient Config Gradient.
 */
export class HeatgridGradientConfigGradient {
  /**
   * Gradient color mode discriminator for heatgrids.
   */
  "mode": HeatgridGradientMode;
  /**
   * Custom color source discriminator for heatgrids.
   */
  "source": HeatgridColorSourceCustom;
  /**
   * Stops.
   */
  "stops": Array<HeatgridStop>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    mode: {
      baseName: "mode",
      type: "HeatgridGradientMode",
      required: true,
    },
    source: {
      baseName: "source",
      type: "HeatgridColorSourceCustom",
      required: true,
    },
    stops: {
      baseName: "stops",
      type: "Array<HeatgridStop>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatgridGradientConfigGradient.attributeTypeMap;
  }

  public constructor() {}
}
