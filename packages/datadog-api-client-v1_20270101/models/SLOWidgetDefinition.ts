/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SLOWidgetDefinitionType } from "./SLOWidgetDefinitionType";
import { SLOWidgetDefinitionViewType } from "./SLOWidgetDefinitionViewType";
import { SloWidgetTimeWindow } from "./SloWidgetTimeWindow";
import { SloWidgetViewMode } from "./SloWidgetViewMode";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Use the SLO and uptime widget to track your SLOs (Service Level Objectives) and uptime on dashboards.
 */
export class SLOWidgetDefinition {
  /**
   * Additional query filters.
   */
  "additionalQueryFilters"?: string;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Global time target.
   */
  "globalTimeTarget"?: string;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Show error budget.
   */
  "showErrorBudget": boolean;
  /**
   * Slo id.
   */
  "sloId": string | null;
  /**
   * Widget Time.
   */
  "time"?: WidgetTime;
  /**
   * Time windows.
   */
  "timeWindows": Array<SloWidgetTimeWindow>;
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
  "type": SLOWidgetDefinitionType;
  /**
   * Slo Widget View Mode.
   */
  "viewMode": SloWidgetViewMode;
  /**
   * SLOWidget Definition View Type.
   */
  "viewType": SLOWidgetDefinitionViewType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    additionalQueryFilters: {
      baseName: "additional_query_filters",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    globalTimeTarget: {
      baseName: "global_time_target",
      type: "string",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    showErrorBudget: {
      baseName: "show_error_budget",
      type: "boolean",
      required: true,
    },
    sloId: {
      baseName: "slo_id",
      type: "string",
      required: true,
    },
    time: {
      baseName: "time",
      type: "WidgetTime",
    },
    timeWindows: {
      baseName: "time_windows",
      type: "Array<SloWidgetTimeWindow>",
      required: true,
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
      type: "SLOWidgetDefinitionType",
      required: true,
    },
    viewMode: {
      baseName: "view_mode",
      type: "SloWidgetViewMode",
      required: true,
    },
    viewType: {
      baseName: "view_type",
      type: "SLOWidgetDefinitionViewType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SLOWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
