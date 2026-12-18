/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The status of the rule in the policy. Setting `blocking`, or enabling a rule that has a `kill` or
 * `network_filter` action,
 * requires the `security_monitoring_cws_agent_rules_actions` permission.
 */

export type CloudWorkloadSecurityAgentPolicyRuleStatus =
  | typeof MONITORING
  | typeof DISABLED
  | typeof BLOCKING
  | UnparsedObject;
export const MONITORING = "monitoring";
export const DISABLED = "disabled";
export const BLOCKING = "blocking";
