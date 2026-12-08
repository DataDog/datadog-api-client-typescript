/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Aggregation operation to compute.
 */

export type RUMTimeseriesAggregation =
  | typeof MIN
  | typeof MAX
  | typeof AVG
  | typeof SUM
  | UnparsedObject;
export const MIN = "min";
export const MAX = "max";
export const AVG = "avg";
export const SUM = "sum";
