import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The generated metric attributes resource type.
 */
export type GeneratedMetricAttributesType =
  | typeof GENERATED_METRIC_ATTRIBUTES
  | UnparsedObject;
export const GENERATED_METRIC_ATTRIBUTES = "generated_metric_attributes";
