import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of the value to compare against. Used only with the `equals`, `!equals`, `greater_than`, and
 * `lower_than` operators. The `greater_than` and `lower_than` operators accept only `signed`, `unsigned`, and
 * `float`.
 */
export type ApplicationSecurityWafCustomRuleConditionParametersType =
  | typeof BOOLEAN
  | typeof SIGNED
  | typeof UNSIGNED
  | typeof FLOAT
  | typeof STRING
  | UnparsedObject;
export const BOOLEAN = "boolean";
export const SIGNED = "signed";
export const UNSIGNED = "unsigned";
export const FLOAT = "float";
export const STRING = "string";
