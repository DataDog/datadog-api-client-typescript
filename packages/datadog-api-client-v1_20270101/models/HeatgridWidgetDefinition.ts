/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HeatgridColorConfig } from "./HeatgridColorConfig";
import { HeatgridLabelColumnConfig } from "./HeatgridLabelColumnConfig";
import { HeatgridLegendConfig } from "./HeatgridLegendConfig";
import { HeatgridSortAndOrderBy } from "./HeatgridSortAndOrderBy";
import { HeatgridWidgetDefinitionType } from "./HeatgridWidgetDefinitionType";
import { TimeseriesFormulaRequest } from "./TimeseriesFormulaRequest";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The heatgrid visualization displays values for each group over time using color.
 */
export class HeatgridWidgetDefinition {
  /**
   * Heatgrid Color Config.
   */
  "color"?: HeatgridColorConfig;
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Heatgrid Label Column Config.
   */
  "labelColumn"?: HeatgridLabelColumnConfig;
  /**
   * Heatgrid Legend Config.
   */
  "legend"?: HeatgridLegendConfig;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Widget requests. The widget displays one formula, which can combine multiple queries.
   */
  "requests": Array<TimeseriesFormulaRequest>;
  /**
   * Heatgrid Sort And Order By.
   */
  "sort": HeatgridSortAndOrderBy;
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
  "type": HeatgridWidgetDefinitionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    color: {
      baseName: "color",
      type: "HeatgridColorConfig",
    },
    customLinks: {
      baseName: "custom_links",
      type: "Array<WidgetCustomLink>",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    labelColumn: {
      baseName: "label_column",
      type: "HeatgridLabelColumnConfig",
    },
    legend: {
      baseName: "legend",
      type: "HeatgridLegendConfig",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    requests: {
      baseName: "requests",
      type: "Array<TimeseriesFormulaRequest>",
      required: true,
    },
    sort: {
      baseName: "sort",
      type: "HeatgridSortAndOrderBy",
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
      type: "HeatgridWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatgridWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
