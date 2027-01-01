/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DashboardBackendWidget } from "./DashboardBackendWidget";
import { GroupWidgetDefinitionDefaultState } from "./GroupWidgetDefinitionDefaultState";
import { GroupWidgetDefinitionType } from "./GroupWidgetDefinitionType";
import { LayoutType } from "./LayoutType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The group widget allows you to keep similar graphs together on your dashboard. Each group has a custom header, can hold one to many graphs, and is collapsible.
 */
export class GroupWidgetDefinition {
  /**
   * Background color.
   */
  "backgroundColor"?: string;
  /**
   * Banner img.
   */
  "bannerImg"?: string;
  /**
   * Group Widget Definition Default State.
   */
  "defaultState"?: GroupWidgetDefinitionDefaultState;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Layout Type.
   */
  "layoutType": LayoutType;
  /**
   * Whether to display the title.
   */
  "showTitle"?: boolean;
  /**
   * Title of the widget.
   */
  "title"?: string;
  /**
   * Type discriminator.
   */
  "type": GroupWidgetDefinitionType;
  /**
   * List of widgets to display in the group.
   */
  "widgets": Array<DashboardBackendWidget>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    backgroundColor: {
      baseName: "background_color",
      type: "string",
    },
    bannerImg: {
      baseName: "banner_img",
      type: "string",
    },
    defaultState: {
      baseName: "default_state",
      type: "GroupWidgetDefinitionDefaultState",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    layoutType: {
      baseName: "layout_type",
      type: "LayoutType",
      required: true,
    },
    showTitle: {
      baseName: "show_title",
      type: "boolean",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "GroupWidgetDefinitionType",
      required: true,
    },
    widgets: {
      baseName: "widgets",
      type: "Array<DashboardBackendWidget>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GroupWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
