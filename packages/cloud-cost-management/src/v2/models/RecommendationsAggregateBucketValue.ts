import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { RecommendationsAggregateBucketValueTimeseriesPoint } from "./RecommendationsAggregateBucketValueTimeseriesPoint";

/**
 * The value of a compute in a bucket, a number for a `total` compute or a list of points for a
 * `timeseries` compute.
 */
export type RecommendationsAggregateBucketValue =
  | number
  | Array<RecommendationsAggregateBucketValueTimeseriesPoint>
  | UnparsedObject;
