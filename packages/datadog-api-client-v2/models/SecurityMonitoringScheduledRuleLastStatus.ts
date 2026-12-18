/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The most recent completed execution's status on the current compatible version. Null if no execution is recorded for that version.
 */

export type SecurityMonitoringScheduledRuleLastStatus =
  | typeof SUCCESS
  | typeof FAILED
  | UnparsedObject;
export const SUCCESS = "success";
export const FAILED = "failed";
