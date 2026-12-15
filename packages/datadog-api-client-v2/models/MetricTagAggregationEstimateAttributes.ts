/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricTagAggregationEstimateStatus } from "./MetricTagAggregationEstimateStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a tag aggregation estimate. Cardinalities are Ingested timeseries, without the distribution multiplier.
 */
export class MetricTagAggregationEstimateAttributes {
  /**
   * Ingested cardinality over the last hour. Null unless `status` is `ok`.
   */
  "currentIngestedCardinality": Int64 | null;
  /**
   * End of the window the estimate is based on. Only set when `status` is `ok`.
   */
  "estimatedAt"?: Date;
  /**
   * Estimated Ingested cardinality once the Agent aggregates the metric. Null unless `status` is `ok`.
   */
  "estimatedIngestedCardinality": Int64 | null;
  /**
   * Estimated reduction: 1 minus estimated over current Ingested cardinality, between 0 and 1. Null unless `status` is `ok`.
   */
  "estimatedReductionRatio": number | null;
  /**
   * Whether `tags` is an exclude list instead of an include list.
   */
  "excludeTagsMode": boolean;
  /**
   * Metric type.
   */
  "metricType"?: string;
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
  "status": MetricTagAggregationEstimateStatus;
  /**
   * Tags of the metric's tag configuration that the Agent aggregates down to. The Agent always keeps `host`.
   */
  "tags": Array<string>;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    currentIngestedCardinality: {
      baseName: "current_ingested_cardinality",
      type: "number",
      required: true,
      format: "int64",
    },
    estimatedAt: {
      baseName: "estimated_at",
      type: "Date",
      format: "date-time",
    },
    estimatedIngestedCardinality: {
      baseName: "estimated_ingested_cardinality",
      type: "number",
      required: true,
      format: "int64",
    },
    estimatedReductionRatio: {
      baseName: "estimated_reduction_ratio",
      type: "number",
      required: true,
      format: "double",
    },
    excludeTagsMode: {
      baseName: "exclude_tags_mode",
      type: "boolean",
      required: true,
    },
    metricType: {
      baseName: "metric_type",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "MetricTagAggregationEstimateStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return MetricTagAggregationEstimateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
