/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The type of the result. The value is always `iac_custom_rule_validation_result`.
 */

export type SecurityIaCCustomRuleValidationResultType =
  | typeof IAC_CUSTOM_RULE_VALIDATION_RESULT
  | UnparsedObject;
export const IAC_CUSTOM_RULE_VALIDATION_RESULT =
  "iac_custom_rule_validation_result";
