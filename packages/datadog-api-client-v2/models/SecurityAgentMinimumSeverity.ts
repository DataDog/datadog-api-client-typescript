/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The lowest signal severity that Bits Security Analyst investigates automatically. It is `medium` until the
 * organization changes it, and goes back to `medium` when Bits Security Analyst is turned off. It does not turn
 * on any detection rule: a lower severity adds investigations only for rules that Bits Security Analyst is
 * already turned on for. The query filter and the supported sources still apply. It does not apply to
 * investigations started by a person or through the API.
 */

export type SecurityAgentMinimumSeverity =
  | typeof INFO
  | typeof LOW
  | typeof MEDIUM
  | typeof HIGH
  | typeof CRITICAL
  | UnparsedObject;
export const INFO = "info";
export const LOW = "low";
export const MEDIUM = "medium";
export const HIGH = "high";
export const CRITICAL = "critical";
