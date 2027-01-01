/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Why the Page has a scheduled release or re-trigger. Read together with `release_at`.
 * Set with `release_at` while a support-hours hold, manual snooze, or acknowledgment re-trigger timer
 * is active in the Page state. Both fields are omitted when none of these states is active.
 *
 * - `team_rules_active_hours`: Execution of the routing rule's policy is held until the next
 *   support-hours window unless a user releases it earlier. Other routing actions can run immediately.
 * - `manual_snooze`: A user snoozed the Page.
 * - `ack_timeout`: An acknowledgment timeout re-triggers the Page. This value does not indicate an
 *   initial support-hours hold or confirm notification delivery.
 */

export type OnCallPageReleaseOrigin =
  | typeof ACK_TIMEOUT
  | typeof TEAM_RULES_ACTIVE_HOURS
  | typeof MANUAL_SNOOZE
  | UnparsedObject;
export const ACK_TIMEOUT = "ack_timeout";
export const TEAM_RULES_ACTIVE_HOURS = "team_rules_active_hours";
export const MANUAL_SNOOZE = "manual_snooze";
