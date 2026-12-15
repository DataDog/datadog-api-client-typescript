import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding.
 */
export type FindingNotificationRuleRoutingMode =
  | typeof MANUAL
  | typeof DYNAMIC
  | UnparsedObject;
export const MANUAL = "manual";
export const DYNAMIC = "dynamic";
