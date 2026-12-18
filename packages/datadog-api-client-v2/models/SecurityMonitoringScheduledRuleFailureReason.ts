/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The failure category. `rule_configuration` means the rule, or the dataset it references, can't run as written. `query_result_too_large` means the query result is too large. `internal_error` means an internal error occurred, usually temporary. `unknown` means the failure details are unavailable, for example because they aged out of the history.
 */

export type SecurityMonitoringScheduledRuleFailureReason =
  | typeof RULE_CONFIGURATION
  | typeof QUERY_RESULT_TOO_LARGE
  | typeof INTERNAL_ERROR
  | typeof UNKNOWN
  | UnparsedObject;
export const RULE_CONFIGURATION = "rule_configuration";
export const QUERY_RESULT_TOO_LARGE = "query_result_too_large";
export const INTERNAL_ERROR = "internal_error";
export const UNKNOWN = "unknown";
