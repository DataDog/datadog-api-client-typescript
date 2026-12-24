/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Timeseries Widget Legend Column.
 */

export type TimeseriesWidgetLegendColumn =
  | typeof MIN
  | typeof AVG
  | typeof SUM
  | typeof MAX
  | typeof VALUE
  | UnparsedObject;
export const MIN = "min";
export const AVG = "avg";
export const SUM = "sum";
export const MAX = "max";
export const VALUE = "value";
