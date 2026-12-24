/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { NoteWidgetDefinitionTickEdge } from "./NoteWidgetDefinitionTickEdge";
import { NoteWidgetDefinitionType } from "./NoteWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetVerticalAlign } from "./WidgetVerticalAlign";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The notes and links widget is similar to free text widget, but allows for more formatting options.
 */
export class NoteWidgetDefinition {
  /**
   * Background color.
   */
  "backgroundColor"?: string;
  /**
   * Content.
   */
  "content": string;
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Font size.
   */
  "fontSize"?: string;
  /**
   * Has padding.
   */
  "hasPadding"?: boolean;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Show tick.
   */
  "showTick"?: boolean;
  /**
   * Widget Text Align.
   */
  "textAlign"?: WidgetTextAlign;
  /**
   * Note Widget Definition Tick Edge.
   */
  "tickEdge"?: NoteWidgetDefinitionTickEdge;
  /**
   * Tick pos.
   */
  "tickPos"?: string;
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
  "type": NoteWidgetDefinitionType;
  /**
   * How to align the widget content vertically.
   */
  "verticalAlign"?: WidgetVerticalAlign;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    backgroundColor: {
      baseName: "background_color",
      type: "string",
    },
    content: {
      baseName: "content",
      type: "string",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
    },
    fontSize: {
      baseName: "font_size",
      type: "string",
    },
    hasPadding: {
      baseName: "has_padding",
      type: "boolean",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    showTick: {
      baseName: "show_tick",
      type: "boolean",
    },
    textAlign: {
      baseName: "text_align",
      type: "WidgetTextAlign",
    },
    tickEdge: {
      baseName: "tick_edge",
      type: "NoteWidgetDefinitionTickEdge",
    },
    tickPos: {
      baseName: "tick_pos",
      type: "string",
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
      type: "NoteWidgetDefinitionType",
      required: true,
    },
    verticalAlign: {
      baseName: "vertical_align",
      type: "WidgetVerticalAlign",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return NoteWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
