/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Server filtering entry type.
 */

export type MetricServerFilteringEntryType =
  | typeof METRIC_SERVER_FILTERING_METRIC_NAMES
  | typeof METRIC_SERVER_FILTERING_PREFIXES
  | typeof METRIC_SERVER_FILTERING_EXCEPT_PREFIXES
  | typeof METRIC_SERVER_FILTERING_EXCEPT_METRIC_NAMES
  | UnparsedObject;
export const METRIC_SERVER_FILTERING_METRIC_NAMES =
  "metric_server_filtering_metric_names";
export const METRIC_SERVER_FILTERING_PREFIXES =
  "metric_server_filtering_prefixes";
export const METRIC_SERVER_FILTERING_EXCEPT_PREFIXES =
  "metric_server_filtering_except_prefixes";
export const METRIC_SERVER_FILTERING_EXCEPT_METRIC_NAMES =
  "metric_server_filtering_except_metric_names";
