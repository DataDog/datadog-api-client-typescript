/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CloudWorkloadSecurityAgentPolicyRuleStatusUpdate } from "./CloudWorkloadSecurityAgentPolicyRuleStatusUpdate";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Update an existing Cloud Workload Security Agent policy
 */
export class CloudWorkloadSecurityAgentPolicyUpdateAttributes {
  /**
   * The description of the policy
   */
  "description"?: string;
  /**
   * Whether the policy is enabled
   */
  "enabled"?: boolean;
  /**
   * The host tags defining where this policy is deployed.
   * Deprecated: use `hostTagsLists` instead. `hostTags` and `hostTagsLists` cannot both be set.
   */
  "hostTags"?: Array<string>;
  /**
   * The host tags defining where this policy is deployed, the inner values are linked with AND, the outer values
   * are linked with OR.
   * `hostTags` and `hostTagsLists` cannot both be set.
   */
  "hostTagsLists"?: Array<Array<string>>;
  /**
   * The name of the policy. It must be unique: a name already used by another policy returns a `400` error.
   */
  "name"?: string;
  /**
   * The new status of rules in the policy. Each rule ID can appear only once.
   * A rule of another custom policy that is not in this policy yet is added to it.
   */
  "rules"?: Array<CloudWorkloadSecurityAgentPolicyRuleStatusUpdate>;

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
    description: {
      baseName: "description",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    hostTags: {
      baseName: "hostTags",
      type: "Array<string>",
    },
    hostTagsLists: {
      baseName: "hostTagsLists",
      type: "Array<Array<string>>",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    rules: {
      baseName: "rules",
      type: "Array<CloudWorkloadSecurityAgentPolicyRuleStatusUpdate>",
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
    return CloudWorkloadSecurityAgentPolicyUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
