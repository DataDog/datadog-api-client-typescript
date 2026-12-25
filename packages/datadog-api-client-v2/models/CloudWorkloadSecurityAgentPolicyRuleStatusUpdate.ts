/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CloudWorkloadSecurityAgentPolicyRuleStatus } from "./CloudWorkloadSecurityAgentPolicyRuleStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The new status of a rule in the policy
 */
export class CloudWorkloadSecurityAgentPolicyRuleStatusUpdate {
  /**
   * The ID of the Agent rule
   */
  "id": string;
  /**
   * The status of the rule in the policy. Setting `blocking`, or enabling a rule that has a `kill` or
   * `network_filter` action,
   * requires the `security_monitoring_cws_agent_rules_actions` permission.
   */
  "status": CloudWorkloadSecurityAgentPolicyRuleStatus;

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
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "CloudWorkloadSecurityAgentPolicyRuleStatus",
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
    return CloudWorkloadSecurityAgentPolicyRuleStatusUpdate.attributeTypeMap;
  }

  public constructor() {}
}
