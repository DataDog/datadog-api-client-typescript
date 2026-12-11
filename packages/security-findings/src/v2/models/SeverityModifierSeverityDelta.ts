import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The direction in which to shift the severity of matched findings by one rank. Shifting down stops at the lowest severity available for the finding type.
 */
export type SeverityModifierSeverityDelta =
  | typeof UP_ONE
  | typeof DOWN_ONE
  | UnparsedObject;
export const UP_ONE = "up_one";
export const DOWN_ONE = "down_one";
