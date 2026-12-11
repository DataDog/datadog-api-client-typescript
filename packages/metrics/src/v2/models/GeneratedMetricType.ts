import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The generated metric resource type.
 */
export type GeneratedMetricType = typeof GENERATED_METRIC | UnparsedObject;
export const GENERATED_METRIC = "generated_metric";
