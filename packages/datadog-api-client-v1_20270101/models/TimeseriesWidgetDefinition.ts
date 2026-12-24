/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AnomalyDetectionConfig } from "./AnomalyDetectionConfig";
import { BackendTimeseriesAxisDefinition } from "./BackendTimeseriesAxisDefinition";
import { LegacyEventOverlayQuery } from "./LegacyEventOverlayQuery";
import { TimeseriesWidgetDefinitionType } from "./TimeseriesWidgetDefinitionType";
import { TimeseriesWidgetLegendColumn } from "./TimeseriesWidgetLegendColumn";
import { TimeseriesWidgetLegendLayout } from "./TimeseriesWidgetLegendLayout";
import { TimeseriesWidgetRequest } from "./TimeseriesWidgetRequest";
import { TimeseriesXAxis } from "./TimeseriesXAxis";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetMarker } from "./WidgetMarker";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The timeseries visualization allows you to display the evolution of one or more metrics, log events, or Indexed Spans over time.
 */
export class TimeseriesWidgetDefinition {
  /**
   * Anomaly Detection Config.
   */
  "anomalyDetection"?: AnomalyDetectionConfig;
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
   * Layout of the timeseries widget legend.
   */
  "legendLayout"?: TimeseriesWidgetLegendLayout;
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
  "requests": Array<TimeseriesWidgetRequest>;
  /**
   * Backend Timeseries Axis Definition.
   */
  "rightYaxis"?: BackendTimeseriesAxisDefinition;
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
  "type": TimeseriesWidgetDefinitionType;
  /**
   * Axis configuration for the x-axis of a time series widget
   * A time series x-axis is a time scale, so none of the numeric-axis options on `Axis` apply
   */
  "xaxis"?: TimeseriesXAxis;
  /**
   * Backend Timeseries Axis Definition.
   */
  "yaxis"?: BackendTimeseriesAxisDefinition;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    anomalyDetection: {
      baseName: "anomaly_detection",
      type: "AnomalyDetectionConfig",
    },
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
      type: "TimeseriesWidgetLegendLayout",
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
      type: "Array<TimeseriesWidgetRequest>",
      required: true,
    },
    rightYaxis: {
      baseName: "right_yaxis",
      type: "BackendTimeseriesAxisDefinition",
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
      type: "TimeseriesWidgetDefinitionType",
      required: true,
    },
    xaxis: {
      baseName: "xaxis",
      type: "TimeseriesXAxis",
    },
    yaxis: {
      baseName: "yaxis",
      type: "BackendTimeseriesAxisDefinition",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TimeseriesWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
