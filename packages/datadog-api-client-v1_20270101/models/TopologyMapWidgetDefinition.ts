/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapInlineData } from "./CustomTopologyMapInlineData";
import { CustomTopologyMapLayout } from "./CustomTopologyMapLayout";
import { TopologyMapWidgetDefinitionRequests } from "./TopologyMapWidgetDefinitionRequests";
import { TopologyMapWidgetDefinitionType } from "./TopologyMapWidgetDefinitionType";
import { WidgetCustomLink } from "./WidgetCustomLink";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * This widget displays a topology of nodes and edges for different data sources. It replaces the service map widget.
 */
export class TopologyMapWidgetDefinition {
  /**
   * List of custom links.
   */
  "customLinks"?: Array<WidgetCustomLink>;
  /**
   * Custom Topology Map Inline Data.
   */
  "data"?: CustomTopologyMapInlineData;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Algorithm for positioning nodes and edges.
   */
  "layout"?: CustomTopologyMapLayout;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Topology request or list of custom topology requests to display in the widget.
   */
  "requests": TopologyMapWidgetDefinitionRequests;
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
  "type": TopologyMapWidgetDefinitionType;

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
    data: {
      baseName: "data",
      type: "CustomTopologyMapInlineData",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    layout: {
      baseName: "layout",
      type: "CustomTopologyMapLayout",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    requests: {
      baseName: "requests",
      type: "TopologyMapWidgetDefinitionRequests",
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
      type: "TopologyMapWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TopologyMapWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
