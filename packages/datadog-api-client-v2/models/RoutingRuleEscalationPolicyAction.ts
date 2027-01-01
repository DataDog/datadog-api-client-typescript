/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RoutingRuleEscalationPolicyActionSupportHours } from "./RoutingRuleEscalationPolicyActionSupportHours";
import { RoutingRuleEscalationPolicyActionType } from "./RoutingRuleEscalationPolicyActionType";
import { Urgency } from "./Urgency";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Triggers an escalation policy.
 */
export class RoutingRuleEscalationPolicyAction {
  /**
   * The number of minutes before an acknowledged Page is re-triggered.
   */
  "ackTimeoutMinutes"?: Int64;
  /**
   * The ID of the escalation policy to route to.
   */
  "policyId": string;
  /**
   * Support hours during which this routing action can execute its escalation policy. Outside these windows, policy execution is held until the next window unless a user releases it earlier. Other routing actions can run immediately. The policy is not skipped in favor of a later rule. Windows use local days and times in `time_zone`, not UTC. This is mutually exclusive with the top-level `time_restriction` field on the routing rule.
   */
  "supportHours"?: RoutingRuleEscalationPolicyActionSupportHours;
  /**
   * Indicates that the action pages an escalation policy. This action can be set once per routing rule item, and is mutually exclusive with the top-level `policy_id` field on the routing rule.
   */
  "type": RoutingRuleEscalationPolicyActionType;
  /**
   * Specifies the level of urgency for a routing rule (low, high, or dynamic).
   */
  "urgency"?: Urgency;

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
    ackTimeoutMinutes: {
      baseName: "ack_timeout_minutes",
      type: "number",
      format: "int64",
    },
    policyId: {
      baseName: "policy_id",
      type: "string",
      required: true,
    },
    supportHours: {
      baseName: "support_hours",
      type: "RoutingRuleEscalationPolicyActionSupportHours",
    },
    type: {
      baseName: "type",
      type: "RoutingRuleEscalationPolicyActionType",
      required: true,
    },
    urgency: {
      baseName: "urgency",
      type: "Urgency",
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
    return RoutingRuleEscalationPolicyAction.attributeTypeMap;
  }

  public constructor() {}
}
