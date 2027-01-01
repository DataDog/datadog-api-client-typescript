/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Data source for basic list stream queries.
 */

export type BasicListStreamDataSource =
  | typeof CASE_STREAM
  | typeof WATCHDOG_ALERTS
  | typeof INCIDENTS_STREAM
  | typeof DETECTION_RULES
  | typeof DATA_OBSERVABILITY_ASSETS
  | UnparsedObject;
export const CASE_STREAM = "case_stream";
export const WATCHDOG_ALERTS = "watchdog_alerts";
export const INCIDENTS_STREAM = "incidents_stream";
export const DETECTION_RULES = "detection_rules";
export const DATA_OBSERVABILITY_ASSETS = "data_observability_assets";
