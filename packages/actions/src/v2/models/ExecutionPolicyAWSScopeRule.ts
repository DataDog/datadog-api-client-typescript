import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * A rule restricting an AWS scope to specific regions.
 */
export class ExecutionPolicyAWSScopeRule {
  /**
   * The AWS regions this rule applies to.
   */
  "targetRegions": Array<string>;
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
    targetRegions: {
      baseName: "target_regions",
      type: "Array<string>",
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
    return ExecutionPolicyAWSScopeRule.attributeTypeMap;
  }

  public constructor() {}
}
