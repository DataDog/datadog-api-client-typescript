/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A notification channel type that dynamic recipients can route to.
 */

export type MonitorNotificationRuleDynamicRecipientsChannelType =
  | typeof SLACK
  | typeof EMAIL
  | typeof MICROSOFT_TEAMS
  | typeof PAGERDUTY
  | typeof SERVICENOW
  | typeof ONCALL
  | UnparsedObject;
export const SLACK = "slack";
export const EMAIL = "email";
export const MICROSOFT_TEAMS = "microsoft-teams";
export const PAGERDUTY = "pagerduty";
export const SERVICENOW = "servicenow";
export const ONCALL = "oncall";
