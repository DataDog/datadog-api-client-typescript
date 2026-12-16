/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The length of the quota window: `daily` or `monthly`. Set when the quota is created; it
 * can't be changed.
 */

export type TelemetryQuotaGranularity =
  | typeof DAILY
  | typeof MONTHLY
  | UnparsedObject;
export const DAILY = "daily";
export const MONTHLY = "monthly";
