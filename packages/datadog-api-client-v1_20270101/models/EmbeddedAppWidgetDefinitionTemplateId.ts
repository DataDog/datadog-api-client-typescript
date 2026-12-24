/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AppBuilderInputValue } from "./AppBuilderInputValue";
import { EmbeddedAppWidgetDefinitionType } from "./EmbeddedAppWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetTime } from "./WidgetTime";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The embedded app widget displays an App Builder app on a dashboard. Exactly one of `app_id` or `template_id` must be provided; they cannot be provided together.
 */
export class EmbeddedAppWidgetDefinitionTemplateId {
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Inputs.
   */
  "inputs"?: Array<AppBuilderInputValue>;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * ID of the built-in app template to embed.
   */
  "templateId": string;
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
   * Type of the embedded app widget.
   */
  "type": EmbeddedAppWidgetDefinitionType;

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
    inputs: {
      baseName: "inputs",
      type: "Array<AppBuilderInputValue>",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    templateId: {
      baseName: "template_id",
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
      type: "EmbeddedAppWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EmbeddedAppWidgetDefinitionTemplateId.attributeTypeMap;
  }

  public constructor() {}
}
