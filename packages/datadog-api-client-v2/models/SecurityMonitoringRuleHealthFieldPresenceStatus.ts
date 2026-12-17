/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The presence status of a field.
 * - `MONITORING`: no issue was found with the field.
 * - `DRIFTING`: the field's log volume drifted from its baseline.
 * - `TRAILING_SILENCE`: the field stopped appearing in recent logs.
 * - `NO_MATCHES`: the field did not appear in any log of the period.
 * - `UNSUPPORTED`: the field has no presence data.
 */

export type SecurityMonitoringRuleHealthFieldPresenceStatus =
  | typeof MONITORING
  | typeof DRIFTING
  | typeof TRAILING_SILENCE
  | typeof NO_MATCHES
  | typeof UNSUPPORTED
  | UnparsedObject;
export const MONITORING = "MONITORING";
export const DRIFTING = "DRIFTING";
export const TRAILING_SILENCE = "TRAILING_SILENCE";
export const NO_MATCHES = "NO_MATCHES";
export const UNSUPPORTED = "UNSUPPORTED";
