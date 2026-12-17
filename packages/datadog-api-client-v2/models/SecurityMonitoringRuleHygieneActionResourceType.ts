/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The rule hygiene action resource type. The value is always `rule_hygiene_action`.
 */

export type SecurityMonitoringRuleHygieneActionResourceType =
  | typeof RULE_HYGIENE_ACTION
  | UnparsedObject;
export const RULE_HYGIENE_ACTION = "rule_hygiene_action";
