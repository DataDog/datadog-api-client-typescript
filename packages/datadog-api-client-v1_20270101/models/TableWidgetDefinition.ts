/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HasSearchBar } from "./HasSearchBar";
import { QueryTableBackendRequest } from "./QueryTableBackendRequest";
import { TableWidgetDefinitionType } from "./TableWidgetDefinitionType";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The table visualization is available on dashboards. It displays columns of metrics grouped by tag key.
 */
export class TableWidgetDefinition {
  /**
   * Auto horizontal scrolling.
   */
  "autoHorizontalScrolling"?: boolean;
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Has Search Bar.
   */
  "hasSearchBar"?: HasSearchBar;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Num sticky columns.
   */
  "numStickyColumns"?: number;
  /**
   * List of widget requests.
   */
  "requests": Array<QueryTableBackendRequest>;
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
  "type": TableWidgetDefinitionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    autoHorizontalScrolling: {
      baseName: "auto_horizontal_scrolling",
      type: "boolean",
    },
    customLinks: {
      baseName: "custom_links",
      type: "Array<WidgetCustomLink>",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    hasSearchBar: {
      baseName: "has_search_bar",
      type: "HasSearchBar",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    numStickyColumns: {
      baseName: "num_sticky_columns",
      type: "number",
      format: "double",
    },
    requests: {
      baseName: "requests",
      type: "Array<QueryTableBackendRequest>",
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
      type: "TableWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TableWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
