import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { EntityRiskContributorsData } from "./EntityRiskContributorsData";

/**
 * Response containing the contributors to an entity's risk score.
 */
export class EntityRiskContributorsResponse {
  /**
   * The contributors to an entity's risk score.
   */
  "data": EntityRiskContributorsData;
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
    data: {
      baseName: "data",
      type: "EntityRiskContributorsData",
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
    return EntityRiskContributorsResponse.attributeTypeMap;
  }

  public constructor() {}
}
