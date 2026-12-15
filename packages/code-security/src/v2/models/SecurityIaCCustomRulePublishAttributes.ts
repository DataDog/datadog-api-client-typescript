import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The publication state to set.
 */
export class SecurityIaCCustomRulePublishAttributes {
  /**
   * `true` to publish the rule, so that scans run it.
   * `false` to unpublish it, so that scans skip it.
   */
  "isPublished": boolean;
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
    isPublished: {
      baseName: "is_published",
      type: "boolean",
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
    return SecurityIaCCustomRulePublishAttributes.attributeTypeMap;
  }

  public constructor() {}
}
