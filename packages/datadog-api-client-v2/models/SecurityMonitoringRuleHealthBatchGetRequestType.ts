/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The batch rule health request resource type. The value is always `batch_get_rule_health_request`.
 */

export type SecurityMonitoringRuleHealthBatchGetRequestType =
  | typeof BATCH_GET_RULE_HEALTH_REQUEST
  | UnparsedObject;
export const BATCH_GET_RULE_HEALTH_REQUEST = "batch_get_rule_health_request";
