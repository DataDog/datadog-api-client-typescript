import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ExecutionPolicyActionPattern } from "./ExecutionPolicyActionPattern";
import { ExecutionPolicyEffect } from "./ExecutionPolicyEffect";
import { ExecutionPolicyScope } from "./ExecutionPolicyScope";
import { ExecutionPolicyTarget } from "./ExecutionPolicyTarget";

/**
 * Attributes used to create or update an execution policy.
 */
export class ExecutionPolicyWriteAttributes {
  /**
   * The set of actions this policy applies to.
   */
  "actionPattern": ExecutionPolicyActionPattern;
  /**
   * Whether the policy allows or denies matching actions.
   */
  "effect": ExecutionPolicyEffect;
  /**
   * The name of the execution policy.
   */
  "name": string;
  /**
   * Restricts where the policy applies. At most one scope type can be set,
   * and it must match the integration of the action pattern. An empty object means
   * the policy has no scope restriction.
   */
  "scope"?: ExecutionPolicyScope;
  /**
   * The targets this policy applies to.
   */
  "targets"?: Array<ExecutionPolicyTarget>;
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
    actionPattern: {
      baseName: "action_pattern",
      type: "ExecutionPolicyActionPattern",
      required: true,
    },
    effect: {
      baseName: "effect",
      type: "ExecutionPolicyEffect",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    scope: {
      baseName: "scope",
      type: "ExecutionPolicyScope",
    },
    targets: {
      baseName: "targets",
      type: "Array<ExecutionPolicyTarget>",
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
    return ExecutionPolicyWriteAttributes.attributeTypeMap;
  }

  public constructor() {}
}
