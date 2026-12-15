import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { EntityRiskContributorsCustom } from "./EntityRiskContributorsCustom";

/**
 * Attributes describing what contributes to an entity's risk score.
 */
export class EntityRiskContributorsAttributes {
  /**
   * Cloud SIEM-specific scoring data for the entity.
   */
  "custom": EntityRiskContributorsCustom;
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
    custom: {
      baseName: "custom",
      type: "EntityRiskContributorsCustom",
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
    return EntityRiskContributorsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
