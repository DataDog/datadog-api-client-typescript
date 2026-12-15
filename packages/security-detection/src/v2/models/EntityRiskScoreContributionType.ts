import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Whether the contribution is applied as points or as a multiplier.
 */
export type EntityRiskScoreContributionType =
  | typeof POINTS
  | typeof MULTIPLIER
  | UnparsedObject;
export const POINTS = "points";
export const MULTIPLIER = "multiplier";
