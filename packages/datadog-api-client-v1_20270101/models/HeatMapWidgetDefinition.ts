/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatmapBackendRequest } from "./HeatmapBackendRequest";
import { HeatMapWidgetDefinitionType } from "./HeatMapWidgetDefinitionType";
import { HeatMapWidgetDefinitionYaxis } from "./HeatMapWidgetDefinitionYaxis";
import { HeatmapXAxis } from "./HeatmapXAxis";
import { LegacyEventOverlayQuery } from "./LegacyEventOverlayQuery";
import { TimeseriesWidgetLegendColumn } from "./TimeseriesWidgetLegendColumn";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetLegendLayout } from "./WidgetLegendLayout";
import { WidgetMarker } from "./WidgetMarker";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The heat map visualization shows metrics aggregated across many tags, such as hosts. The more hosts that have a particular value, the darker that square is.
 */
export class HeatMapWidgetDefinition {
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * List of widget events. Deprecated - Use `overlay` request type instead.
   */
  "events"?: Array<LegacyEventOverlayQuery>;
  /**
   * Legend Columns.
   */
  "legendColumns"?: Array<TimeseriesWidgetLegendColumn>;
  /**
   * Layout of the widget legend.
   */
  "legendLayout"?: WidgetLegendLayout;
  /**
   * (Deprecated) The widget legend was replaced by a tooltip and sidebar.
   */
  "legendSize"?: string;
  /**
   * Backend Markers Array.
   */
  "markers"?: Array<WidgetMarker>;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * List of widget requests.
   */
  "requests": Array<HeatmapBackendRequest>;
  /**
   * Whether to display the legend.
   */
  "showLegend"?: boolean;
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
  "type": HeatMapWidgetDefinitionType;
  /**
   * Heatmap XAxis.
   */
  "xaxis"?: HeatmapXAxis;
  /**
   * Y-axis controls for the widget.
   */
  "yaxis"?: HeatMapWidgetDefinitionYaxis;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    customLinks: {
      baseName: "custom_links",
      type: "Array<WidgetCustomLink>",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    events: {
      baseName: "events",
      type: "Array<LegacyEventOverlayQuery>",
    },
    legendColumns: {
      baseName: "legend_columns",
      type: "Array<TimeseriesWidgetLegendColumn>",
    },
    legendLayout: {
      baseName: "legend_layout",
      type: "WidgetLegendLayout",
    },
    legendSize: {
      baseName: "legend_size",
      type: "string",
    },
    markers: {
      baseName: "markers",
      type: "Array<WidgetMarker>",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    requests: {
      baseName: "requests",
      type: "Array<HeatmapBackendRequest>",
      required: true,
    },
    showLegend: {
      baseName: "show_legend",
      type: "boolean",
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
      type: "HeatMapWidgetDefinitionType",
      required: true,
    },
    xaxis: {
      baseName: "xaxis",
      type: "HeatmapXAxis",
    },
    yaxis: {
      baseName: "yaxis",
      type: "HeatMapWidgetDefinitionYaxis",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatMapWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
