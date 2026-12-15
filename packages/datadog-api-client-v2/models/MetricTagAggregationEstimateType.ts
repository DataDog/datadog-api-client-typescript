/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Tag aggregation estimate resource type.
 */

export type MetricTagAggregationEstimateType =
  | typeof METRIC_TAG_AGGREGATION_ESTIMATES
  | UnparsedObject;
export const METRIC_TAG_AGGREGATION_ESTIMATES =
  "metric_tag_aggregation_estimates";
