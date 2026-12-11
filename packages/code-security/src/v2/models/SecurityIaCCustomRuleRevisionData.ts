import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRuleRevisionAttributes } from "./SecurityIaCCustomRuleRevisionAttributes";
import { SecurityIaCCustomRuleRevisionType } from "./SecurityIaCCustomRuleRevisionType";

/**
 * One revision of an IaC custom rule.
 */
export class SecurityIaCCustomRuleRevisionData {
  /**
   * The attributes of one revision of an IaC custom rule.
   */
  "attributes": SecurityIaCCustomRuleRevisionAttributes;
  /**
   * The ID of the revision.
   */
  "id": string;
  /**
   * The type of the resource. The value is always `iac_custom_rule_revisions`.
   */
  "type": SecurityIaCCustomRuleRevisionType;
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
      type: "SecurityIaCCustomRuleRevisionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityIaCCustomRuleRevisionType",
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
    return SecurityIaCCustomRuleRevisionData.attributeTypeMap;
  }

  public constructor() {}
}
