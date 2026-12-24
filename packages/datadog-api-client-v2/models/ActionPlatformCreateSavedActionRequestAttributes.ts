/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformSavedActionAttributesVisibility } from "./ActionPlatformSavedActionAttributesVisibility";
import { ActionPlatformSavedActionRequestSnippet } from "./ActionPlatformSavedActionRequestSnippet";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request attributes.
 */
export class ActionPlatformCreateSavedActionRequestAttributes {
  /**
   * Action display name.
   */
  "actionDisplayName": string;
  /**
   * Fully qualified action name.
   */
  "actionFqn": string;
  /**
   * Saved action description.
   */
  "description"?: string;
  /**
   * Saved action name.
   */
  "name": string;
  /**
   * Saved action configuration supplied on write. The integration is computed by the server.
   */
  "snippetData": ActionPlatformSavedActionRequestSnippet;
  /**
   * Saved action visibility.
   */
  "visibility": ActionPlatformSavedActionAttributesVisibility;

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
      required: true,
    },
    actionFqn: {
      baseName: "actionFqn",
      type: "string",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    snippetData: {
      baseName: "snippetData",
      type: "ActionPlatformSavedActionRequestSnippet",
      required: true,
    },
    visibility: {
      baseName: "visibility",
      type: "ActionPlatformSavedActionAttributesVisibility",
      required: true,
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
    return ActionPlatformCreateSavedActionRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
