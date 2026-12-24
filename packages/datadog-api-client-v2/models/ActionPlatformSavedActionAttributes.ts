/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformSavedActionAttributesVisibility } from "./ActionPlatformSavedActionAttributesVisibility";
import { ActionPlatformSavedActionSnippet } from "./ActionPlatformSavedActionSnippet";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Saved action attributes. Property names use camel case.
 */
export class ActionPlatformSavedActionAttributes {
  /**
   * Action display name.
   */
  "actionDisplayName"?: string;
  /**
   * Fully qualified action name.
   */
  "actionFqn"?: string;
  /**
   * Creation time.
   */
  "createdAt"?: Date;
  /**
   * Saved action description.
   */
  "description"?: string;
  /**
   * Saved action name.
   */
  "name"?: string;
  /**
   * Reusable action configuration.
   */
  "snippetData"?: ActionPlatformSavedActionSnippet;
  /**
   * Last update time.
   */
  "updatedAt"?: Date;
  /**
   * Saved action visibility.
   */
  "visibility"?: ActionPlatformSavedActionAttributesVisibility;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    actionDisplayName: {
      baseName: "actionDisplayName",
      type: "string",
    },
    actionFqn: {
      baseName: "actionFqn",
      type: "string",
    },
    createdAt: {
      baseName: "createdAt",
      type: "Date",
      format: "date-time",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    snippetData: {
      baseName: "snippetData",
      type: "ActionPlatformSavedActionSnippet",
    },
    updatedAt: {
      baseName: "updatedAt",
      type: "Date",
      format: "date-time",
    },
    visibility: {
      baseName: "visibility",
      type: "ActionPlatformSavedActionAttributesVisibility",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ActionPlatformSavedActionAttributes.attributeTypeMap;
  }

  public constructor() {}
}
