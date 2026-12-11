import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of the result. The value is always `iac_custom_rule_validation_result`.
 */
export type SecurityIaCCustomRuleValidationResultType =
  | typeof IAC_CUSTOM_RULE_VALIDATION_RESULT
  | UnparsedObject;
export const IAC_CUSTOM_RULE_VALIDATION_RESULT =
  "iac_custom_rule_validation_result";
