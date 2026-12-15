import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRuleValidationResultAttributes } from "./SecurityIaCCustomRuleValidationResultAttributes";
import { SecurityIaCCustomRuleValidationResultType } from "./SecurityIaCCustomRuleValidationResultType";

/**
 * The result of the validation.
 */
export class SecurityIaCCustomRuleValidationResultData {
  /**
   * The outcome of the validation.
   */
  "attributes": SecurityIaCCustomRuleValidationResultAttributes;
  /**
   * The ID of this validation result, a random UUID (universally unique identifier).
   */
  "id": string;
  /**
   * The type of the result. The value is always `iac_custom_rule_validation_result`.
   */
  "type": SecurityIaCCustomRuleValidationResultType;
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
      type: "SecurityIaCCustomRuleValidationResultAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityIaCCustomRuleValidationResultType",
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
    return SecurityIaCCustomRuleValidationResultData.attributeTypeMap;
  }

  public constructor() {}
}
