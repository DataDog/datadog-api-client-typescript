/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TreemapBackendRequest } from "./TreemapBackendRequest";
import { TreeMapWidgetDefinitionColorBy } from "./TreeMapWidgetDefinitionColorBy";
import { TreeMapWidgetDefinitionGroupBy } from "./TreeMapWidgetDefinitionGroupBy";
import { TreeMapWidgetDefinitionSizeBy } from "./TreeMapWidgetDefinitionSizeBy";
import { TreeMapWidgetDefinitionType } from "./TreeMapWidgetDefinitionType";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The treemap visualization enables you to display hierarchical and nested data. It is well suited for queries that describe part-whole relationships, such as resource usage by availability zone, data center, or team.
 */
export class TreeMapWidgetDefinition {
  /**
   * Tree Map Widget Definition Color By.
   */
  "colorBy"?: TreeMapWidgetDefinitionColorBy;
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Grouping for process-memory treemaps: `process`, `user`, or `family`.
   */
  "groupBy"?: TreeMapWidgetDefinitionGroupBy;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * List of widget requests.
   */
  "requests": Array<TreemapBackendRequest>;
  /**
   * Tree Map Widget Definition Size By.
   */
  "sizeBy"?: TreeMapWidgetDefinitionSizeBy;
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
  "type": TreeMapWidgetDefinitionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    colorBy: {
      baseName: "color_by",
      type: "TreeMapWidgetDefinitionColorBy",
    },
    customLinks: {
      baseName: "custom_links",
      type: "Array<WidgetCustomLink>",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    groupBy: {
      baseName: "group_by",
      type: "TreeMapWidgetDefinitionGroupBy",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    requests: {
      baseName: "requests",
      type: "Array<TreemapBackendRequest>",
      required: true,
    },
    sizeBy: {
      baseName: "size_by",
      type: "TreeMapWidgetDefinitionSizeBy",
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
      type: "TreeMapWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TreeMapWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
