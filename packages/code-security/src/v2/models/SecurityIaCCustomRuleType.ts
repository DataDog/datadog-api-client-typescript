import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of the resource. The value is always `iac_custom_rules`.
 */
export type SecurityIaCCustomRuleType =
  | typeof IAC_CUSTOM_RULES
  | UnparsedObject;
export const IAC_CUSTOM_RULES = "iac_custom_rules";
