/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The rule health resource type. The value is always `rule_health`.
 */

export type SecurityMonitoringRuleHealthType =
  | typeof RULE_HEALTH
  | UnparsedObject;
export const RULE_HEALTH = "rule_health";
