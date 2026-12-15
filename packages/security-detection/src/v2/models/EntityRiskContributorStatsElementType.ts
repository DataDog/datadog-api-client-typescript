import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The contributor type these statistics describe.
 */
export type EntityRiskContributorStatsElementType =
  | typeof SIGNALS
  | typeof MISCONFIGURATIONS
  | typeof IDENTITY_RISKS
  | UnparsedObject;
export const SIGNALS = "signals";
export const MISCONFIGURATIONS = "misconfigurations";
export const IDENTITY_RISKS = "identity_risks";
