/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Indicates which mode to use for a metrics histogram query
 * 'distribution_metric' - the underlying metric is a distribution-type metric, which are stored in the backend as sketches. This is used by our Distribution Metrics feature: https://docs.datadoghq.com/graphing/metrics/distributions/
 * 'pre_binned_metric' - the underlying metric is a count-type metric, whose values contain counts of data points, and the metric is tagged with information about the value boundaries for each histogram bin. This form is used by some OTel distribution metrics integrations, for example.
 */

export type HistogramMode =
  | typeof DISTRIBUTION_METRIC
  | typeof PRE_BINNED_METRIC
  | UnparsedObject;
export const DISTRIBUTION_METRIC = "distribution_metric";
export const PRE_BINNED_METRIC = "pre_binned_metric";
