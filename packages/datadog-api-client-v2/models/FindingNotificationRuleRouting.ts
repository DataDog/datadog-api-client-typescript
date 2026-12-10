/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingNotificationRuleDynamicRouting } from "./FindingNotificationRuleDynamicRouting";
import { FindingNotificationRuleManualRouting } from "./FindingNotificationRuleManualRouting";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target.
 */

export type FindingNotificationRuleRouting =
  | FindingNotificationRuleManualRouting
  | FindingNotificationRuleDynamicRouting
  | UnparsedObject;
