import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Attributes of a user referenced by a work item.
 */
export class CaseIncludedUserAttributes {
  /**
   * Whether the user is active.
   */
  "active"?: boolean;
  /**
   * The email address of the user.
   */
  "email"?: string;
  /**
   * The Datadog handle of the user.
   */
  "handle"?: string;
  /**
   * The display name of the user.
   */
  "name"?: string;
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
    active: {
      baseName: "active",
      type: "boolean",
    },
    email: {
      baseName: "email",
      type: "string",
    },
    handle: {
      baseName: "handle",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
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
    return CaseIncludedUserAttributes.attributeTypeMap;
  }

  public constructor() {}
}
