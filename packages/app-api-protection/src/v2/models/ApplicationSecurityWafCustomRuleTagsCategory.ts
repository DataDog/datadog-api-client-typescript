import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The category of the WAF rule: `business_logic`, `attack_attempt`, `security_response`, or `api_security`.
 * A `business_logic` rule cannot be blocking.
 */
export type ApplicationSecurityWafCustomRuleTagsCategory =
  | typeof ATTACK_ATTEMPT
  | typeof BUSINESS_LOGIC
  | typeof SECURITY_RESPONSE
  | typeof API_SECURITY
  | UnparsedObject;
export const ATTACK_ATTEMPT = "attack_attempt";
export const BUSINESS_LOGIC = "business_logic";
export const SECURITY_RESPONSE = "security_response";
export const API_SECURITY = "api_security";
