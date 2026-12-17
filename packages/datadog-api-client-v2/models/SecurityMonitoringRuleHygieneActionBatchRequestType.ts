/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The batch hygiene action request resource type. The value is always `batch_rule_hygiene_action_request`.
 */

export type SecurityMonitoringRuleHygieneActionBatchRequestType =
  | typeof BATCH_RULE_HYGIENE_ACTION_REQUEST
  | UnparsedObject;
export const BATCH_RULE_HYGIENE_ACTION_REQUEST =
  "batch_rule_hygiene_action_request";
