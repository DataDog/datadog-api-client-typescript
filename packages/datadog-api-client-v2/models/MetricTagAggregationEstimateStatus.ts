/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Why an estimate was or wasn't computed. Only `ok` carries cardinalities.
 * - `unsupported_metric_type`: Agent-side tag aggregation only applies to distributions and rates.
 * - `no_tag_configuration`: the metric has no tag configuration, or an empty exclude list, so there is nothing to aggregate away.
 * - `recently_configured`: the tag configuration changed inside the estimation window.
 * - `no_ingested_volume`: the metric reported no Ingested cardinality over the last hour.
 * - `no_cardinality_data`: the estimator had no data for the metric over the estimation window.
 * - `metric_not_found`: the metric doesn't exist.
 * - `error`: the estimate failed or didn't finish in time; retrying may succeed.
 */

export type MetricTagAggregationEstimateStatus =
  | typeof OK
  | typeof UNSUPPORTED_METRIC_TYPE
  | typeof NO_TAG_CONFIGURATION
  | typeof RECENTLY_CONFIGURED
  | typeof NO_INGESTED_VOLUME
  | typeof NO_CARDINALITY_DATA
  | typeof METRIC_NOT_FOUND
  | typeof ERROR
  | UnparsedObject;
export const OK = "ok";
export const UNSUPPORTED_METRIC_TYPE = "unsupported_metric_type";
export const NO_TAG_CONFIGURATION = "no_tag_configuration";
export const RECENTLY_CONFIGURED = "recently_configured";
export const NO_INGESTED_VOLUME = "no_ingested_volume";
export const NO_CARDINALITY_DATA = "no_cardinality_data";
export const METRIC_NOT_FOUND = "metric_not_found";
export const ERROR = "error";
