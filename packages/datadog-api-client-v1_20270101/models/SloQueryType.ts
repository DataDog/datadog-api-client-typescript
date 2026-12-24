/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Slo Query Type.
 */

export type SloQueryType =
  | typeof MONITOR
  | typeof METRIC
  | typeof TIME_SLICE
  | UnparsedObject;
export const MONITOR = "monitor";
export const METRIC = "metric";
export const TIME_SLICE = "time_slice";
