import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { GeneratedMetric } from "./GeneratedMetric";
import { Metric } from "./Metric";
import { MetricTagConfiguration } from "./MetricTagConfiguration";

/**
 * Object for a metrics and metric tag configurations.
 */
export type MetricsAndMetricTagConfigurations =
  | Metric
  | MetricTagConfiguration
  | GeneratedMetric
  | UnparsedObject;
