import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { FindingNotificationRuleDynamicRouting } from "./FindingNotificationRuleDynamicRouting";
import { FindingNotificationRuleManualRouting } from "./FindingNotificationRuleManualRouting";

/**
 * The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target.
 */
export type FindingNotificationRuleRouting =
  | FindingNotificationRuleManualRouting
  | FindingNotificationRuleDynamicRouting
  | UnparsedObject;
