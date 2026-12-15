import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The JSON:API type for notification rules. It is shared with the notification rules endpoints at `/api/v2/security/vulnerabilities/notification_rules`, which read and write the same notification rules as this API.
 */
export type FindingNotificationRuleType =
  | typeof NOTIFICATION_RULES
  | UnparsedObject;
export const NOTIFICATION_RULES = "notification_rules";
