/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MonitorSummaryWidgetDefinitionColorPreference } from "./MonitorSummaryWidgetDefinitionColorPreference";
import { MonitorSummaryWidgetDefinitionDisplayFormat } from "./MonitorSummaryWidgetDefinitionDisplayFormat";
import { MonitorSummaryWidgetDefinitionLastTriggeredFormat } from "./MonitorSummaryWidgetDefinitionLastTriggeredFormat";
import { MonitorSummaryWidgetDefinitionSummaryType } from "./MonitorSummaryWidgetDefinitionSummaryType";
import { MonitorSummaryWidgetDefinitionType } from "./MonitorSummaryWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The monitor summary widget displays a summary view of all your Datadog monitors, or a subset based on a query.
 */
export class MonitorSummaryWidgetDefinition {
  /**
   * Monitor Summary Widget Definition Color Preference.
   */
  "colorPreference"?: MonitorSummaryWidgetDefinitionColorPreference;
  /**
   * Count.
   */
  "count"?: number;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Monitor Summary Widget Definition Display Format.
   */
  "displayFormat"?: MonitorSummaryWidgetDefinitionDisplayFormat;
  /**
   * Hide zero counts.
   */
  "hideZeroCounts"?: boolean;
  /**
   * Monitor Summary Widget Definition Last Triggered Format.
   */
  "lastTriggeredFormat"?: MonitorSummaryWidgetDefinitionLastTriggeredFormat;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Query.
   */
  "query": string;
  /**
   * Show investigation.
   */
  "showInvestigation"?: boolean;
  /**
   * Show last triggered.
   */
  "showLastTriggered"?: boolean;
  /**
   * Show priority.
   */
  "showPriority"?: boolean;
  /**
   * Show status.
   */
  "showStatus"?: boolean;
  /**
   * Show sub groups.
   */
  "showSubGroups"?: boolean;
  /**
   * Sorting configuration for the results.
   */
  "sort"?: string;
  /**
   * The start of the list. Typically 0.
   */
  "start"?: number;
  /**
   * Monitor Summary Widget Definition Summary Type.
   */
  "summaryType"?: MonitorSummaryWidgetDefinitionSummaryType;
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
  "type": MonitorSummaryWidgetDefinitionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    colorPreference: {
      baseName: "color_preference",
      type: "MonitorSummaryWidgetDefinitionColorPreference",
    },
    count: {
      baseName: "count",
      type: "number",
      format: "double",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    displayFormat: {
      baseName: "display_format",
      type: "MonitorSummaryWidgetDefinitionDisplayFormat",
    },
    hideZeroCounts: {
      baseName: "hide_zero_counts",
      type: "boolean",
    },
    lastTriggeredFormat: {
      baseName: "last_triggered_format",
      type: "MonitorSummaryWidgetDefinitionLastTriggeredFormat",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    showInvestigation: {
      baseName: "show_investigation",
      type: "boolean",
    },
    showLastTriggered: {
      baseName: "show_last_triggered",
      type: "boolean",
    },
    showPriority: {
      baseName: "show_priority",
      type: "boolean",
    },
    showStatus: {
      baseName: "show_status",
      type: "boolean",
    },
    showSubGroups: {
      baseName: "show_sub_groups",
      type: "boolean",
    },
    sort: {
      baseName: "sort",
      type: "string",
    },
    start: {
      baseName: "start",
      type: "number",
      format: "double",
    },
    summaryType: {
      baseName: "summary_type",
      type: "MonitorSummaryWidgetDefinitionSummaryType",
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
      type: "MonitorSummaryWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return MonitorSummaryWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
