/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FunnelGroupByDisplay } from "./FunnelGroupByDisplay";
import { FunnelWidgetDefinitionRequestsItem } from "./FunnelWidgetDefinitionRequestsItem";
import { FunnelWidgetDefinitionType } from "./FunnelWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The funnel visualization displays a funnel of user sessions that maps a sequence of view navigation and user interaction in your application.
 */
export class FunnelWidgetDefinition {
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Defines how group-by are displayed in the funnel with a steps viz
   * - stacked: the group-by are displayed on a single bar on top of each other
   * - side_by_side: the group-by are displayed as a side-by-side bar chart for each step
   */
  "groupedDisplay"?: FunnelGroupByDisplay;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * List of widget requests.
   */
  "requests": [FunnelWidgetDefinitionRequestsItem];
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
  "type": FunnelWidgetDefinitionType;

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
    groupedDisplay: {
      baseName: "grouped_display",
      type: "FunnelGroupByDisplay",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    requests: {
      baseName: "requests",
      type: "[FunnelWidgetDefinitionRequestsItem]",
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
      type: "FunnelWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FunnelWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
