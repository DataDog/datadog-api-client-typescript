/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FORMSIZES } from "./FORMSIZES";
import { SplitConfig } from "./SplitConfig";
import { SplitGraphWidgetDefinitionSourceWidgetDefinition } from "./SplitGraphWidgetDefinitionSourceWidgetDefinition";
import { SplitGraphWidgetDefinitionType } from "./SplitGraphWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The split graph widget allows you to create repeating units of a graph - one for each value in a group (for example: one per service)
 */
export class SplitGraphWidgetDefinition {
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Has uniform y axes.
   */
  "hasUniformYAxes"?: boolean;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * FORMSIZES.
   */
  "size": FORMSIZES;
  /**
   * Definition of the widget to split across multiple graphs.
   */
  "sourceWidgetDefinition": SplitGraphWidgetDefinitionSourceWidgetDefinition;
  /**
   * Split Config.
   */
  "splitConfig": SplitConfig;
  /**
   * Widget Time.
   */
  "time"?: WidgetTime;
  /**
   * Title of the widget.
   */
  "title"?: string;
  /**
   * Widget Text Align.
   */
  "titleAlign"?: WidgetTextAlign;
  /**
   * Size of the title.
   */
  "titleSize"?: string;
  /**
   * Type discriminator.
   */
  "type": SplitGraphWidgetDefinitionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    description: {
      baseName: "description",
      type: "string",
    },
    hasUniformYAxes: {
      baseName: "has_uniform_y_axes",
      type: "boolean",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    size: {
      baseName: "size",
      type: "FORMSIZES",
      required: true,
    },
    sourceWidgetDefinition: {
      baseName: "source_widget_definition",
      type: "SplitGraphWidgetDefinitionSourceWidgetDefinition",
      required: true,
    },
    splitConfig: {
      baseName: "split_config",
      type: "SplitConfig",
      required: true,
    },
    time: {
      baseName: "time",
      type: "WidgetTime",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    titleAlign: {
      baseName: "title_align",
      type: "WidgetTextAlign",
    },
    titleSize: {
      baseName: "title_size",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "SplitGraphWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SplitGraphWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
