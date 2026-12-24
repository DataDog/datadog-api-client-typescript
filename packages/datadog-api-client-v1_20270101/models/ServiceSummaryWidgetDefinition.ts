/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ServiceSummaryLayout } from "./ServiceSummaryLayout";
import { ServiceSummarySize } from "./ServiceSummarySize";
import { ServiceSummaryWidgetDefinitionType } from "./ServiceSummaryWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The service summary displays the graphs of a chosen service in your dashboard.
 */
export class ServiceSummaryWidgetDefinition {
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Service Summary Layout.
   */
  "displayFormat"?: ServiceSummaryLayout;
  /**
   * Environment name.
   */
  "env": string;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * APM service name.
   */
  "service": string;
  /**
   * Show breakdown.
   */
  "showBreakdown"?: boolean;
  /**
   * Show distribution.
   */
  "showDistribution"?: boolean;
  /**
   * Show errors.
   */
  "showErrors"?: boolean;
  /**
   * Show hits.
   */
  "showHits"?: boolean;
  /**
   * Show latency.
   */
  "showLatency"?: boolean;
  /**
   * Show resource list.
   */
  "showResourceList"?: boolean;
  /**
   * Service Summary Size.
   */
  "sizeFormat"?: ServiceSummarySize;
  /**
   * Span name.
   */
  "spanName": string;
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
  "type": ServiceSummaryWidgetDefinitionType;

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
    displayFormat: {
      baseName: "display_format",
      type: "ServiceSummaryLayout",
    },
    env: {
      baseName: "env",
      type: "string",
      required: true,
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    service: {
      baseName: "service",
      type: "string",
      required: true,
    },
    showBreakdown: {
      baseName: "show_breakdown",
      type: "boolean",
    },
    showDistribution: {
      baseName: "show_distribution",
      type: "boolean",
    },
    showErrors: {
      baseName: "show_errors",
      type: "boolean",
    },
    showHits: {
      baseName: "show_hits",
      type: "boolean",
    },
    showLatency: {
      baseName: "show_latency",
      type: "boolean",
    },
    showResourceList: {
      baseName: "show_resource_list",
      type: "boolean",
    },
    sizeFormat: {
      baseName: "size_format",
      type: "ServiceSummarySize",
    },
    spanName: {
      baseName: "span_name",
      type: "string",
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
      type: "ServiceSummaryWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ServiceSummaryWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
