/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Preset `date-fns` format strings for rendering day-resolution x-axis ticks
 * (e.g. `Jun 6`). `auto` keeps the existing automatic day-format behavior.
 */

export type TimeseriesXAxisDayDateFormat =
  | typeof AUTO
  | typeof MMM_D
  | typeof MMM_D__YYYY
  | typeof MM_DD_YYYY
  | typeof DD_MM_YYYY
  | typeof MMMM_D__YYYY
  | UnparsedObject;
export const AUTO = "auto";
export const MMM_D = "MMM d";
export const MMM_D__YYYY = "MMM d, yyyy";
export const MM_DD_YYYY = "MM/dd/yyyy";
export const DD_MM_YYYY = "dd/MM/yyyy";
export const MMMM_D__YYYY = "MMMM d, yyyy";
