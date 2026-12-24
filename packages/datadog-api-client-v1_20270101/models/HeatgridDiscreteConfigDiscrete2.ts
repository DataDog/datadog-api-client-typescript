/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatgridColorSourcePreset } from "./HeatgridColorSourcePreset";
import { HeatgridDiscreteMode } from "./HeatgridDiscreteMode";
import { HeatgridPresetName } from "./HeatgridPresetName";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatgrid Discrete Config Discrete2.
 */
export class HeatgridDiscreteConfigDiscrete2 {
  /**
   * Discrete color mode discriminator for heatgrids.
   */
  "mode": HeatgridDiscreteMode;
  /**
   * Heatgrid Preset Name.
   */
  "presetName": HeatgridPresetName;
  /**
   * Preset color source discriminator for heatgrids.
   */
  "source": HeatgridColorSourcePreset;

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
      type: "HeatgridDiscreteMode",
      required: true,
    },
    presetName: {
      baseName: "preset_name",
      type: "HeatgridPresetName",
      required: true,
    },
    source: {
      baseName: "source",
      type: "HeatgridColorSourcePreset",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatgridDiscreteConfigDiscrete2.attributeTypeMap;
  }

  public constructor() {}
}
