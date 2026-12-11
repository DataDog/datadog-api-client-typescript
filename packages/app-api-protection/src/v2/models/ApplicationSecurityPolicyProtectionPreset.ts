import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * A protection preset, which makes a predefined set of Datadog-managed WAF rules blocking.
 */
export type ApplicationSecurityPolicyProtectionPreset =
  | typeof ATTACK_TOOLS
  | typeof RASP
  | typeof ALL_CONFIDENCE_ONE
  | UnparsedObject;
export const ATTACK_TOOLS = "attack-tools";
export const RASP = "rasp";
export const ALL_CONFIDENCE_ONE = "all-confidence-one";
