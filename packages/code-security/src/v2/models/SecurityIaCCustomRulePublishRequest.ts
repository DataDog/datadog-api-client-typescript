import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRulePublishData } from "./SecurityIaCCustomRulePublishData";

/**
 * The request to publish or unpublish an IaC custom rule.
 */
export class SecurityIaCCustomRulePublishRequest {
  /**
   * The publication state of the IaC custom rule.
   */
  "data": SecurityIaCCustomRulePublishData;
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
      type: "SecurityIaCCustomRulePublishData",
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
    return SecurityIaCCustomRulePublishRequest.attributeTypeMap;
  }

  public constructor() {}
}
