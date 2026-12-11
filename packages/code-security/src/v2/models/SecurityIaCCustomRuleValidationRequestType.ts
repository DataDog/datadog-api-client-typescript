import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of the request. The value is always `iac_custom_rule_validation_request`.
 */
export type SecurityIaCCustomRuleValidationRequestType =
  | typeof IAC_CUSTOM_RULE_VALIDATION_REQUEST
  | UnparsedObject;
export const IAC_CUSTOM_RULE_VALIDATION_REQUEST =
  "iac_custom_rule_validation_request";
