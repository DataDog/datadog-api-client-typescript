/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RecommendationsAggregateBucketValueTimeseriesPoint } from "./RecommendationsAggregateBucketValueTimeseriesPoint";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The value of a compute in a bucket, a number for a `total` compute or a list of points for a
 * `timeseries` compute.
 */

export type RecommendationsAggregateBucketValue =
  | number
  | Array<RecommendationsAggregateBucketValueTimeseriesPoint>
  | UnparsedObject;
