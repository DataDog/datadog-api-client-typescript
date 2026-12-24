/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Time Slice SLOs are measured by comparing the value of a metric to a threshold over
 * discrete chunks of time ('time slices'), usually 5 min each. SLO Status is calculated
 * with the formula: Good Minutes / Total Minutes * 100. For example, let's take a look at
 * an example SLO definition: "p99 latency for <my service> is less than 500ms"
 *
 * In this example, 'Good Minutes' refers to the number of minutes where the p99 latency was
 * less than 500ms for the service, and 'Bad Minutes' refers to the number of minutes where the
 * p99 latency was over 500ms for the service.
 *
 * Monitor SLOs are computed similarly using monitor evaluation results, and thus share
 * the same measurement types and units as time slice SLOs.
 */

export type SloMeasureMinutes =
  | typeof GOOD_MINUTES
  | typeof BAD_MINUTES
  | UnparsedObject;
export const GOOD_MINUTES = "good_minutes";
export const BAD_MINUTES = "bad_minutes";
