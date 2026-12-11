import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OnCallTeamData } from "./OnCallTeamData";

/**
 * Response containing the teams that have On-Call configured.
 */
export class OnCallTeamsResponse {
  /**
   * The teams that have On-Call configured.
   */
  "data": Array<OnCallTeamData>;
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
      type: "Array<OnCallTeamData>",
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
    return OnCallTeamsResponse.attributeTypeMap;
  }

  public constructor() {}
}
