import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRuleAttributes } from "./SecurityIaCCustomRuleAttributes";
import { SecurityIaCCustomRuleType } from "./SecurityIaCCustomRuleType";

/**
 * An IaC custom rule and its current revision.
 */
export class SecurityIaCCustomRuleData {
  /**
   * The attributes of an IaC custom rule, from its current revision.
   */
  "attributes": SecurityIaCCustomRuleAttributes;
  /**
   * The ID of the rule, for example `custom-terraform-aws-s3-bucket-without-encryption`.
   */
  "id": string;
  /**
   * The type of the resource. The value is always `iac_custom_rules`.
   */
  "type": SecurityIaCCustomRuleType;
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
      type: "SecurityIaCCustomRuleAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityIaCCustomRuleType",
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
    return SecurityIaCCustomRuleData.attributeTypeMap;
  }

  public constructor() {}
}
