/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The health status of a rule.
 * - `UNSUPPORTED`: the rule has no health data.
 * - `MONITORING`: no issue was found with the fields the rule relies on.
 * - `NEEDS_ATTENTION`: one or more fields the rule relies on show an issue.
 * - `MUTED`: a `MUTED` hygiene action overrides the status, for 30 days.
 * - `ACK`: an `ACK` hygiene action overrides the status, until the rule's detection logic changes and the rule has health data for the new version. Updates that only change the rule's name, message, tags, or notifications do not end an `ACK`.
 */

export type SecurityMonitoringRuleHealthStatus =
  | typeof UNSUPPORTED
  | typeof MONITORING
  | typeof NEEDS_ATTENTION
  | typeof MUTED
  | typeof ACK
  | UnparsedObject;
export const UNSUPPORTED = "UNSUPPORTED";
export const MONITORING = "MONITORING";
export const NEEDS_ATTENTION = "NEEDS_ATTENTION";
export const MUTED = "MUTED";
export const ACK = "ACK";
