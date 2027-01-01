/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Span kind to query. Required when `operation_mode` is `union`. Must not be set when `operation_mode` is `primary`.
 */

export type MonitorFormulaAndFunctionApmMetricSpanKind =
  | typeof SERVER
  | typeof CLIENT
  | typeof PRODUCER
  | typeof CONSUMER
  | typeof INTERNAL
  | UnparsedObject;
export const SERVER = "server";
export const CLIENT = "client";
export const PRODUCER = "producer";
export const CONSUMER = "consumer";
export const INTERNAL = "internal";
