/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApmMetricsHistogramRequest } from "./ApmMetricsHistogramRequest";
import { ApmStatsHistogramRequest } from "./ApmStatsHistogramRequest";
import { EventsHistogramRequest } from "./EventsHistogramRequest";
import { MetricsHistogramRequest } from "./MetricsHistogramRequest";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Histogram of points request type
 * This request format is used for histogram-of-points queries, which visualize the total counts of how many of the raw data points fall within each histogram bin.
 */

export type HistogramRequest =
  | MetricsHistogramRequest
  | ApmStatsHistogramRequest
  | ApmMetricsHistogramRequest
  | EventsHistogramRequest
  | UnparsedObject;
