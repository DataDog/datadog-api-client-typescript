/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The scheduled rule executions resource type.
 */

export type SecurityMonitoringScheduledRuleExecutionsType =
  | typeof SCHEDULED_RULE_EXECUTIONS
  | UnparsedObject;
export const SCHEDULED_RULE_EXECUTIONS = "scheduled_rule_executions";
