/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Alignment behavior by window type:
 * - month is calendar aligned (months are not uniformly sized due to leap years, February, etc)
 * - week is calendar aligned (starts on Monday), rather than using the same weekday as today
 * - days are calculated relative to midnight
 */

export type CohortWindowSize =
  | typeof DAY
  | typeof WEEK
  | typeof MONTH
  | UnparsedObject;
export const DAY = "day";
export const WEEK = "week";
export const MONTH = "month";
