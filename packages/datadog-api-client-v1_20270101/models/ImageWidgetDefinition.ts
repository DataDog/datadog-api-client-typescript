/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ImageMargin } from "./ImageMargin";
import { ImageWidgetDefinitionSizing } from "./ImageWidgetDefinitionSizing";
import { ImageWidgetDefinitionType } from "./ImageWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";
import { WidgetVerticalAlign } from "./WidgetVerticalAlign";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The image widget allows you to embed an image on your dashboard. An image can be a PNG, JPG, or animated GIF.
 */
export class ImageWidgetDefinition {
  /**
   * Caption.
   */
  "caption"?: string;
  /**
   * Has background.
   */
  "hasBackground"?: boolean;
  /**
   * Has border.
   */
  "hasBorder"?: boolean;
  /**
   * Widget Text Align.
   */
  "horizontalAlign"?: WidgetTextAlign;
  /**
   * Image Margin.
   */
  "margin"?: ImageMargin;
  /**
   * How to size the image in the widget, mapped to CSS `object-fit`: `fill`, `contain` (default), `cover`, `none`, or `scale-down`. Legacy aliases `zoom`, `fit`, and `center` are also accepted; numeric values are accepted for legacy compatibility but have no effect.
   */
  "sizing"?: ImageWidgetDefinitionSizing;
  /**
   * Type discriminator.
   */
  "type": ImageWidgetDefinitionType;
  /**
   * Url.
   */
  "url": string;
  /**
   * Url dark theme.
   */
  "urlDarkTheme"?: string;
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
    caption: {
      baseName: "caption",
      type: "string",
    },
    hasBackground: {
      baseName: "has_background",
      type: "boolean",
    },
    hasBorder: {
      baseName: "has_border",
      type: "boolean",
    },
    horizontalAlign: {
      baseName: "horizontal_align",
      type: "WidgetTextAlign",
    },
    margin: {
      baseName: "margin",
      type: "ImageMargin",
    },
    sizing: {
      baseName: "sizing",
      type: "ImageWidgetDefinitionSizing",
    },
    type: {
      baseName: "type",
      type: "ImageWidgetDefinitionType",
      required: true,
    },
    url: {
      baseName: "url",
      type: "string",
      required: true,
    },
    urlDarkTheme: {
      baseName: "url_dark_theme",
      type: "string",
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
    return ImageWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
