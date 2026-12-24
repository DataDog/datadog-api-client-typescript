/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Time window over which to evaluate the SLO to get its value.
 * Note that this isn't the same as the time window for the graph; this means that for each data point in the SLO history, the SLO is evaluated for the time range ending at the time of the data point
 */

export type SloTimeWindow =
  | typeof SEVEN_D
  | typeof THIRTY_D
  | typeof NINETY_D
  | UnparsedObject;
export const SEVEN_D = "7d";
export const THIRTY_D = "30d";
export const NINETY_D = "90d";
