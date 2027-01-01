/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BackendDistributionYAxis } from "./BackendDistributionYAxis";
import { DistributionBackendRequest } from "./DistributionBackendRequest";
import { DistributionWidgetDefinitionType } from "./DistributionWidgetDefinitionType";
import { DistributionXAxis } from "./DistributionXAxis";
import { TimeseriesWidgetLegendColumn } from "./TimeseriesWidgetLegendColumn";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetLegendLayout } from "./WidgetLegendLayout";
import { WidgetMarker } from "./WidgetMarker";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The Distribution visualization is another way of showing metrics
 * aggregated across one or several tags, such as hosts.
 * Unlike the heat map, a distribution graph’s x-axis is quantity rather than time.
 */
export class DistributionWidgetDefinition {
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * The description of the widget.
   */
  "description"?: string;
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
  "requests": Array<DistributionBackendRequest>;
  /**
   * (Deprecated) The widget legend was replaced by a tooltip and sidebar.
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
  "type": DistributionWidgetDefinitionType;
  /**
   * Axis configuration for the x-axis of a distribution widget
   * Since a distribution widget x-axis shows a scale of values, the options are slightly different than normal y-axes
   */
  "xaxis"?: DistributionXAxis;
  /**
   * Backend Distribution YAxis.
   */
  "yaxis"?: BackendDistributionYAxis;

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
      type: "Array<DistributionBackendRequest>",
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
      type: "DistributionWidgetDefinitionType",
      required: true,
    },
    xaxis: {
      baseName: "xaxis",
      type: "DistributionXAxis",
    },
    yaxis: {
      baseName: "yaxis",
      type: "BackendDistributionYAxis",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DistributionWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
