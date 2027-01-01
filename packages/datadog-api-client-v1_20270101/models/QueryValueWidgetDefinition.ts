/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { QueryValueBackendRequest } from "./QueryValueBackendRequest";
import { QueryValueWidgetDefinitionType } from "./QueryValueWidgetDefinitionType";
import { TimeseriesBackground } from "./TimeseriesBackground";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query values display the current value of a given metric, APM, or log query.
 */
export class QueryValueWidgetDefinition {
  /**
   * Autoscale.
   */
  "autoscale"?: boolean;
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * Custom unit.
   */
  "customUnit"?: string;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Number of decimals to show. If not defined, the widget uses the raw value.
   */
  "precision"?: number;
  /**
   * List of widget requests.
   */
  "requests": Array<QueryValueBackendRequest>;
  /**
   * Widget Text Align.
   */
  "textAlign"?: WidgetTextAlign;
  /**
   * Widget Time.
   */
  "time"?: WidgetTime;
  /**
   * Timeseries Background.
   */
  "timeseriesBackground"?: TimeseriesBackground;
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
  "type": QueryValueWidgetDefinitionType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    autoscale: {
      baseName: "autoscale",
      type: "boolean",
    },
    customLinks: {
      baseName: "custom_links",
      type: "Array<WidgetCustomLink>",
    },
    customUnit: {
      baseName: "custom_unit",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    precision: {
      baseName: "precision",
      type: "number",
      format: "double",
    },
    requests: {
      baseName: "requests",
      type: "Array<QueryValueBackendRequest>",
      required: true,
    },
    textAlign: {
      baseName: "text_align",
      type: "WidgetTextAlign",
    },
    time: {
      baseName: "time",
      type: "WidgetTime",
    },
    timeseriesBackground: {
      baseName: "timeseries_background",
      type: "TimeseriesBackground",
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
      type: "QueryValueWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return QueryValueWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
