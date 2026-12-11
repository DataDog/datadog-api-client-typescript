import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of the resource. The value is always `iac_custom_rule_revisions`.
 */
export type SecurityIaCCustomRuleRevisionType =
  | typeof IAC_CUSTOM_RULE_REVISIONS
  | UnparsedObject;
export const IAC_CUSTOM_RULE_REVISIONS = "iac_custom_rule_revisions";
