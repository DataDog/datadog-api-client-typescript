/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A hygiene action on a rule.
 * - `MUTED`: overrides the rule's health status for 30 days.
 * - `ACK`: overrides the rule's health status until the rule's detection logic changes and the rule has health data for the new version. Updates that only change the rule's name, message, tags, or notifications do not end an `ACK`.
 * - `NO_ACTION`: clears any previous override.
 */

export type SecurityMonitoringRuleHygieneActionType =
  | typeof MUTED
  | typeof ACK
  | typeof NO_ACTION
  | UnparsedObject;
export const MUTED = "MUTED";
export const ACK = "ACK";
export const NO_ACTION = "NO_ACTION";
