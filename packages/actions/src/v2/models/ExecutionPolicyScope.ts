import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ExecutionPolicyAWSScope } from "./ExecutionPolicyAWSScope";
import { ExecutionPolicyAzureScope } from "./ExecutionPolicyAzureScope";
import { ExecutionPolicyKubernetesScope } from "./ExecutionPolicyKubernetesScope";
import { ExecutionPolicyRemoteActionRshellScope } from "./ExecutionPolicyRemoteActionRshellScope";
import { ExecutionPolicyScriptScope } from "./ExecutionPolicyScriptScope";
import { ExecutionPolicySlackScope } from "./ExecutionPolicySlackScope";

/**
 * Restricts where the policy applies. At most one scope type can be set,
 * and it must match the integration of the action pattern. An empty object means
 * the policy has no scope restriction.
 */
export class ExecutionPolicyScope {
  /**
   * Restricts the policy to specific AWS regions.
   */
  "aws"?: ExecutionPolicyAWSScope;
  /**
   * Restricts the policy to specific Azure subscriptions.
   */
  "azure"?: ExecutionPolicyAzureScope;
  /**
   * Restricts the policy to specific Kubernetes namespaces.
   */
  "kubernetes"?: ExecutionPolicyKubernetesScope;
  /**
   * Restricts the policy to specific remote shell paths.
   */
  "remoteActionRshell"?: ExecutionPolicyRemoteActionRshellScope;
  /**
   * Restricts the policy to specific scripts.
   */
  "scripts"?: ExecutionPolicyScriptScope;
  /**
   * Restricts the policy to specific Slack private channel names.
   */
  "slack"?: ExecutionPolicySlackScope;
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
    aws: {
      baseName: "aws",
      type: "ExecutionPolicyAWSScope",
    },
    azure: {
      baseName: "azure",
      type: "ExecutionPolicyAzureScope",
    },
    kubernetes: {
      baseName: "kubernetes",
      type: "ExecutionPolicyKubernetesScope",
    },
    remoteActionRshell: {
      baseName: "remote_action_rshell",
      type: "ExecutionPolicyRemoteActionRshellScope",
    },
    scripts: {
      baseName: "scripts",
      type: "ExecutionPolicyScriptScope",
    },
    slack: {
      baseName: "slack",
      type: "ExecutionPolicySlackScope",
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
    return ExecutionPolicyScope.attributeTypeMap;
  }

  public constructor() {}
}
