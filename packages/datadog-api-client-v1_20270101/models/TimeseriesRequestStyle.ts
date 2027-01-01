/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TimeseriesColorOrder } from "./TimeseriesColorOrder";
import { ValueLabelsDensity } from "./ValueLabelsDensity";
import { WidgetLineType } from "./WidgetLineType";
import { WidgetLineWidth } from "./WidgetLineWidth";
import { WidgetStyleOrderBy } from "./WidgetStyleOrderBy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Timeseries Request Style.
 */
export class TimeseriesRequestStyle {
  /**
   * Options for ordering timeseries gradient color palettes
   * 'monotonic' - colors ordered by lightness/darkness
   * 'shuffled' - colors are staggered, consecutive series don't have consecutive colors
   */
  "colorOrder"?: TimeseriesColorOrder;
  /**
   * If true, the value is displayed as a label relative to the data point.
   */
  "hasValueLabels"?: boolean;
  /**
   * Widget Line Type.
   */
  "lineType"?: WidgetLineType;
  /**
   * Widget Line Width.
   */
  "lineWidth"?: WidgetLineWidth;
  /**
   * How to order series in timeseries visualizations.
   * - `tags`: Order series alphabetically by tag name (default behavior)
   * - `values`: Order series by their current metric values (typically descending)
   */
  "orderBy"?: WidgetStyleOrderBy;
  /**
   * Order reverse.
   */
  "orderReverse"?: boolean;
  /**
   * Palette.
   */
  "palette"?: string;
  /**
   * Value Labels Density.
   */
  "valueLabelsDensity"?: ValueLabelsDensity;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    colorOrder: {
      baseName: "color_order",
      type: "TimeseriesColorOrder",
    },
    hasValueLabels: {
      baseName: "has_value_labels",
      type: "boolean",
    },
    lineType: {
      baseName: "line_type",
      type: "WidgetLineType",
    },
    lineWidth: {
      baseName: "line_width",
      type: "WidgetLineWidth",
    },
    orderBy: {
      baseName: "order_by",
      type: "WidgetStyleOrderBy",
    },
    orderReverse: {
      baseName: "order_reverse",
      type: "boolean",
    },
    palette: {
      baseName: "palette",
      type: "string",
    },
    valueLabelsDensity: {
      baseName: "value_labels_density",
      type: "ValueLabelsDensity",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TimeseriesRequestStyle.attributeTypeMap;
  }

  public constructor() {}
}
