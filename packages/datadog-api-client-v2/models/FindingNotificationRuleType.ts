/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The JSON:API type for notification rules. It is shared with the notification rules endpoints at `/api/v2/security/vulnerabilities/notification_rules`, which read and write the same notification rules as this API.
 */

export type FindingNotificationRuleType =
  | typeof NOTIFICATION_RULES
  | UnparsedObject;
export const NOTIFICATION_RULES = "notification_rules";
