/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionConnectionDataType } from "./ActionConnectionDataType";
import { ActionPlatformConnectionAttributes } from "./ActionPlatformConnectionAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Action connection resource.
 */
export class ActionPlatformConnection {
  /**
   * Action connection attributes.
   */
  "attributes": ActionPlatformConnectionAttributes;
  /**
   * Resource identifier.
   */
  "id": string;
  /**
   * Resource metadata.
   */
  "meta"?: { [key: string]: any };
  /**
   * Related resource identifiers.
   */
  "relationships"?: { [key: string]: any };
  /**
   * The definition of `ActionConnectionDataType` object.
   */
  "type": ActionConnectionDataType;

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
      type: "ActionPlatformConnectionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "{ [key: string]: any; }",
    },
    relationships: {
      baseName: "relationships",
      type: "{ [key: string]: any; }",
    },
    type: {
      baseName: "type",
      type: "ActionConnectionDataType",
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
    return ActionPlatformConnection.attributeTypeMap;
  }

  public constructor() {}
}
