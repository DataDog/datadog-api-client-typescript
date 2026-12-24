/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Preset `date-fns` format strings for rendering month-resolution x-axis
 * ticks. `auto` keeps the existing automatic month-format behavior.
 */

export type TimeseriesXAxisMonthDateFormat =
  | typeof AUTO
  | typeof MMM
  | typeof MMM_YYYY
  | typeof MM_YYYY
  | typeof MMMM_YYYY
  | UnparsedObject;
export const AUTO = "auto";
export const MMM = "MMM";
export const MMM_YYYY = "MMM yyyy";
export const MM_YYYY = "MM/yyyy";
export const MMMM_YYYY = "MMMM yyyy";
