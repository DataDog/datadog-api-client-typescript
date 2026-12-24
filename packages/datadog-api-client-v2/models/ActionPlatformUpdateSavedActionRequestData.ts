/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformUpdateSavedActionRequestAttributes } from "./ActionPlatformUpdateSavedActionRequestAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request resource. The path parameter selects the action to update.
 */
export class ActionPlatformUpdateSavedActionRequestData {
  /**
   * Update attributes. A nonempty name is required, even for partial updates.
   */
  "attributes": ActionPlatformUpdateSavedActionRequestAttributes;
  /**
   * Optional saved action identifier. The server selects the action using the path parameter.
   */
  "id"?: string;
  /**
   * JSON:API resource type. Request and response type values can differ.
   */
  "type": string;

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
    attributes: {
      baseName: "attributes",
      type: "ActionPlatformUpdateSavedActionRequestAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "string",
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
    return ActionPlatformUpdateSavedActionRequestData.attributeTypeMap;
  }

  public constructor() {}
}
