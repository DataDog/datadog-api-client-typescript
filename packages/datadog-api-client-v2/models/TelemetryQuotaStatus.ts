/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The current enforcement status of the quota.
 * - `ok`: no notification threshold has been crossed.
 * - `notified`: a notification threshold has been crossed, but events aren't being limited.
 * - `quota_met`: usage has reached the limit, but no sampling or dropping applies yet.
 * - `sampling`: the quota is sampling events.
 * - `dropping`: the quota is dropping events.
 * - `disabled`: the quota isn't enabled.
 */

export type TelemetryQuotaStatus =
  | typeof OK
  | typeof NOTIFIED
  | typeof QUOTA_MET
  | typeof SAMPLING
  | typeof DROPPING
  | typeof DISABLED
  | UnparsedObject;
export const OK = "ok";
export const NOTIFIED = "notified";
export const QUOTA_MET = "quota_met";
export const SAMPLING = "sampling";
export const DROPPING = "dropping";
export const DISABLED = "disabled";
