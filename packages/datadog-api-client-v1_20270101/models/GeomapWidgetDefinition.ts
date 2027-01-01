/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapBackendRequest } from "./GeomapBackendRequest";
import { GeomapStyle } from "./GeomapStyle";
import { GeomapView } from "./GeomapView";
import { GeomapWidgetDefinitionType } from "./GeomapWidgetDefinitionType";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * This visualization displays a series of values by country on a world map.
 */
export class GeomapWidgetDefinition {
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Array of request objects to display in the widget. May include an optional request for the region layer and/or an optional request for the points layer. Region layer requests must contain a `group-by` tag whose value is a country ISO code.
   */
  "requests": Array<GeomapBackendRequest>;
  /**
   * Geomap Style.
   */
  "style": GeomapStyle;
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
  "type": GeomapWidgetDefinitionType;
  /**
   * Geomap View.
   */
  "view": GeomapView;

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
    notes: {
      baseName: "notes",
      type: "string",
    },
    requests: {
      baseName: "requests",
      type: "Array<GeomapBackendRequest>",
      required: true,
    },
    style: {
      baseName: "style",
      type: "GeomapStyle",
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
      type: "GeomapWidgetDefinitionType",
      required: true,
    },
    view: {
      baseName: "view",
      type: "GeomapView",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GeomapWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
