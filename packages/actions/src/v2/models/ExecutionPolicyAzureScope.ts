import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ExecutionPolicyAzureScopeRule } from "./ExecutionPolicyAzureScopeRule";

/**
 * Restricts the policy to specific Azure subscriptions.
 */
export class ExecutionPolicyAzureScope {
  /**
   * The Azure scope rules.
   */
  "rules": Array<ExecutionPolicyAzureScopeRule>;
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
      type: "Array<ExecutionPolicyAzureScopeRule>",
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
    return ExecutionPolicyAzureScope.attributeTypeMap;
  }

  public constructor() {}
}
