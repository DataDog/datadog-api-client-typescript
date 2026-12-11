import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OnCallTeamData } from "./OnCallTeamData";

/**
 * Response containing a single team that has On-Call configured.
 */
export class OnCallTeamResponse {
  /**
   * A team that has On-Call configured.
   */
  "data": OnCallTeamData;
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
      type: "OnCallTeamData",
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
    return OnCallTeamResponse.attributeTypeMap;
  }

  public constructor() {}
}
