/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformSavedActionAttributesVisibility } from "./ActionPlatformSavedActionAttributesVisibility";
import { ActionPlatformSavedActionRequestSnippet } from "./ActionPlatformSavedActionRequestSnippet";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Update attributes. A nonempty name is required, even for partial updates.
 */
export class ActionPlatformUpdateSavedActionRequestAttributes {
  /**
   * Action display name.
   */
  "actionDisplayName"?: string;
  /**
   * Fully qualified action name.
   */
  "actionFqn"?: string;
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
  "snippetData"?: ActionPlatformSavedActionRequestSnippet;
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
    return ActionPlatformUpdateSavedActionRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
