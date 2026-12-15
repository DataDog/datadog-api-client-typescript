import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The contributor type.
 */
export type EntityRiskContributorType =
  | typeof DETECTION_RULE
  | typeof MISCONFIGURATION
  | typeof IDENTITY_RISK
  | UnparsedObject;
export const DETECTION_RULE = "detection_rule";
export const MISCONFIGURATION = "misconfiguration";
export const IDENTITY_RISK = "identity_risk";
