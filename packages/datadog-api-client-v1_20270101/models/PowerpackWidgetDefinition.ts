/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { PowerpackBackendTemplateVariables } from "./PowerpackBackendTemplateVariables";
import { PowerpackState } from "./PowerpackState";
import { PowerpackWidgetDefinitionType } from "./PowerpackWidgetDefinitionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The powerpack widget embeds a reusable group of widgets on a dashboard by `powerpack_id`.
 */
export class PowerpackWidgetDefinition {
  /**
   * Background color.
   */
  "backgroundColor"?: string;
  /**
   * Banner img.
   */
  "bannerImg"?: string;
  /**
   * UUID of the associated powerpack.
   */
  "powerpackId": string;
  /**
   * Whether to display the title.
   */
  "showTitle"?: boolean;
  /**
   * Powerpack State.
   */
  "state"?: PowerpackState;
  /**
   * Powerpack Backend Template Variables.
   */
  "templateVariables"?: PowerpackBackendTemplateVariables;
  /**
   * Title of the widget.
   */
  "title"?: string;
  /**
   * Type discriminator.
   */
  "type": PowerpackWidgetDefinitionType;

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
    bannerImg: {
      baseName: "banner_img",
      type: "string",
    },
    powerpackId: {
      baseName: "powerpack_id",
      type: "string",
      required: true,
    },
    showTitle: {
      baseName: "show_title",
      type: "boolean",
    },
    state: {
      baseName: "state",
      type: "PowerpackState",
    },
    templateVariables: {
      baseName: "template_variables",
      type: "PowerpackBackendTemplateVariables",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "PowerpackWidgetDefinitionType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return PowerpackWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
