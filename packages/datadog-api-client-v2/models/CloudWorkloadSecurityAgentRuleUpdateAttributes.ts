/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CloudWorkloadSecurityAgentRuleAction } from "./CloudWorkloadSecurityAgentRuleAction";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Update an existing Cloud Workload Security Agent rule
 */
export class CloudWorkloadSecurityAgentRuleUpdateAttributes {
  /**
   * The array of actions the rule can perform if triggered
   */
  "actions"?: Array<CloudWorkloadSecurityAgentRuleAction>;
  /**
   * Constrain the rule to specific versions of the Datadog Agent
   */
  "agentVersion"?: string;
  /**
   * The description of the Agent rule, at most 1000 characters long
   */
  "description"?: string;
  /**
   * The disabled policies that the rule belongs to. Cannot be combined with `policy_id`.
   */
  "disabled"?: Array<string>;
  /**
   * Whether the Agent rule is enabled
   */
  "enabled"?: boolean;
  /**
   * The rate limiting duration of the Agent rule, in nanoseconds.
   */
  "every"?: Int64;
  /**
   * The SECL expression of the Agent rule, at most 4096 characters long
   */
  "expression"?: string;
  /**
   * The group of rules the Agent rule belongs to. It can only contain alphanumeric characters and underscores, and is at most 255 characters long.
   */
  "groupId"?: string;
  /**
   * The monitoring policies that the rule belongs to. Cannot be combined with `policy_id`.
   */
  "monitoring"?: Array<string>;
  /**
   * The ID of the policy where the Agent rule is saved. Cannot be combined with `monitoring` or `disabled`.
   */
  "policyId"?: string;
  /**
   * The list of product tags associated with the rule
   */
  "productTags"?: Array<string>;
  /**
   * Whether the rule is silent.
   */
  "silent"?: boolean;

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
    actions: {
      baseName: "actions",
      type: "Array<CloudWorkloadSecurityAgentRuleAction>",
    },
    agentVersion: {
      baseName: "agent_version",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    disabled: {
      baseName: "disabled",
      type: "Array<string>",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    every: {
      baseName: "every",
      type: "number",
      format: "int64",
    },
    expression: {
      baseName: "expression",
      type: "string",
    },
    groupId: {
      baseName: "group_id",
      type: "string",
    },
    monitoring: {
      baseName: "monitoring",
      type: "Array<string>",
    },
    policyId: {
      baseName: "policy_id",
      type: "string",
    },
    productTags: {
      baseName: "product_tags",
      type: "Array<string>",
    },
    silent: {
      baseName: "silent",
      type: "boolean",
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
    return CloudWorkloadSecurityAgentRuleUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
