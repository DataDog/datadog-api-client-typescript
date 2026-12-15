import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of action to take when the WAF custom rule blocks a request.
 */
export type ApplicationSecurityWafCustomRuleActionAction =
  | typeof REDIRECT_REQUEST
  | typeof BLOCK_REQUEST
  | typeof BLOCK_BY_AUTH
  | UnparsedObject;
export const REDIRECT_REQUEST = "redirect_request";
export const BLOCK_REQUEST = "block_request";
export const BLOCK_BY_AUTH = "block_by_auth";
