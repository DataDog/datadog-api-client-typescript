/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { Axis } from "./Axis";
import { Marker } from "./Marker";
import { PointPlotDataProjectionRequest } from "./PointPlotDataProjectionRequest";
import { PointPlotWidgetDefinitionType } from "./PointPlotWidgetDefinitionType";
import { ScatterPlotLegendType } from "./ScatterPlotLegendType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The point plot displays individual data points over time.
 */
export class PointPlotWidgetDefinition {
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Scatter Plot Legend Type.
   */
  "legend"?: ScatterPlotLegendType;
  /**
   * List of markers.
   */
  "markers"?: Array<Marker>;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * List of widget requests.
   */
  "requests": Array<PointPlotDataProjectionRequest>;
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
  "type": PointPlotWidgetDefinitionType;
  /**
   * Axis.
   */
  "yaxis"?: Axis;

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
    legend: {
      baseName: "legend",
      type: "ScatterPlotLegendType",
    },
    markers: {
      baseName: "markers",
      type: "Array<Marker>",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    requests: {
      baseName: "requests",
      type: "Array<PointPlotDataProjectionRequest>",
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
      type: "PointPlotWidgetDefinitionType",
      required: true,
    },
    yaxis: {
      baseName: "yaxis",
      type: "Axis",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return PointPlotWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
