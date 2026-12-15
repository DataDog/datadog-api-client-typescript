import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ExecutionPolicyAWSScopeRule } from "./ExecutionPolicyAWSScopeRule";

/**
 * Restricts the policy to specific AWS regions.
 */
export class ExecutionPolicyAWSScope {
  /**
   * The AWS scope rules.
   */
  "rules": Array<ExecutionPolicyAWSScopeRule>;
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
    rules: {
      baseName: "rules",
      type: "Array<ExecutionPolicyAWSScopeRule>",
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
    return ExecutionPolicyAWSScope.attributeTypeMap;
  }

  public constructor() {}
}
