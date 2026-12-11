import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Attributes of a team that has On-Call configured.
 */
export class OnCallTeamAttributes {
  /**
   * The team's avatar. Empty if the team has no avatar.
   */
  "avatar": string;
  /**
   * The team's description. Empty if the team has no description.
   */
  "description": string;
  /**
   * The team's handle.
   */
  "handle": string;
  /**
   * The team's name.
   */
  "name": string;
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
    avatar: {
      baseName: "avatar",
      type: "string",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    handle: {
      baseName: "handle",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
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
    return OnCallTeamAttributes.attributeTypeMap;
  }

  public constructor() {}
}
