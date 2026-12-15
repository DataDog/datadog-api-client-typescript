import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRuleData } from "./SecurityIaCCustomRuleData";
import { SecurityIaCCustomRulesResponseMeta } from "./SecurityIaCCustomRulesResponseMeta";

/**
 * A page of IaC custom rules.
 */
export class SecurityIaCCustomRulesResponse {
  /**
   * A list of IaC custom rules.
   */
  "data": Array<SecurityIaCCustomRuleData>;
  /**
   * Information about the list of rules.
   */
  "meta": SecurityIaCCustomRulesResponseMeta;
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
      type: "Array<SecurityIaCCustomRuleData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityIaCCustomRulesResponseMeta",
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
    return SecurityIaCCustomRulesResponse.attributeTypeMap;
  }

  public constructor() {}
}
