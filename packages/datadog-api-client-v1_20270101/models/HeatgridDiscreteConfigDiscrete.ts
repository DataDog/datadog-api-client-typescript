/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatgridBin } from "./HeatgridBin";
import { HeatgridColorSourceCustom } from "./HeatgridColorSourceCustom";
import { HeatgridDiscreteMode } from "./HeatgridDiscreteMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatgrid Discrete Config Discrete.
 */
export class HeatgridDiscreteConfigDiscrete {
  /**
   * Bins.
   */
  "bins": Array<HeatgridBin>;
  /**
   * Discrete color mode discriminator for heatgrids.
   */
  "mode": HeatgridDiscreteMode;
  /**
   * Custom color source discriminator for heatgrids.
   */
  "source": HeatgridColorSourceCustom;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    bins: {
      baseName: "bins",
      type: "Array<HeatgridBin>",
      required: true,
    },
    mode: {
      baseName: "mode",
      type: "HeatgridDiscreteMode",
      required: true,
    },
    source: {
      baseName: "source",
      type: "HeatgridColorSourceCustom",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatgridDiscreteConfigDiscrete.attributeTypeMap;
  }

  public constructor() {}
}
