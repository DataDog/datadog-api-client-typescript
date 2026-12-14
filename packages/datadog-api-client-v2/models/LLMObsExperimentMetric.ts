/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsExperimentMetricError } from "./LLMObsExperimentMetricError";
import { LLMObsMetricAssessment } from "./LLMObsMetricAssessment";
import { LLMObsMetricScoreType } from "./LLMObsMetricScoreType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A metric associated with an Agent Observability experiment span.
 */
export class LLMObsExperimentMetric {
  /**
   * Assessment result for an Agent Observability experiment metric.
   */
  "assessment"?: LLMObsMetricAssessment;
  /**
   * Boolean value. Used when `metric_type` is `boolean`.
   */
  "booleanValue"?: boolean;
  /**
   * Categorical value. Used when `metric_type` is `categorical`.
   */
  "categoricalValue"?: string;
  /**
   * Error details for an experiment metric evaluation.
   */
  "error"?: LLMObsExperimentMetricError;
  /**
   * Whether a higher numeric score is better. Set to `false` when a lower score is better. Only valid when `metric_type` is `score`. If omitted, the comparison uses the boolean value of `metadata.higher_is_better` when present, or the default direction otherwise.
   */
  "higherIsBetter"?: boolean;
  /**
   * JSON value. Used when `metric_type` is `json`.
   */
  "jsonValue"?: { [key: string]: any };
  /**
   * Label or name for the metric.
   */
  "label": string;
  /**
   * Arbitrary metadata associated with the metric. For a numeric score, clients can set `higher_is_better` here when they cannot send the top-level field.
   */
  "metadata"?: { [key: string]: any };
  /**
   * Type of metric recorded for an Agent Observability experiment.
   */
  "metricType": LLMObsMetricScoreType;
  /**
   * Human-readable reasoning for the metric value.
   */
  "reasoning"?: string;
  /**
   * Numeric score value. Used when `metric_type` is `score`.
   */
  "scoreValue"?: number;
  /**
   * The ID of the span this metric measures.
   */
  "spanId": string;
  /**
   * List of tags associated with the metric.
   */
  "tags"?: Array<string>;
  /**
   * Timestamp when the metric was recorded, in milliseconds since Unix epoch.
   */
  "timestampMs": Int64;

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
    assessment: {
      baseName: "assessment",
      type: "LLMObsMetricAssessment",
    },
    booleanValue: {
      baseName: "boolean_value",
      type: "boolean",
    },
    categoricalValue: {
      baseName: "categorical_value",
      type: "string",
    },
    error: {
      baseName: "error",
      type: "LLMObsExperimentMetricError",
    },
    higherIsBetter: {
      baseName: "higher_is_better",
      type: "boolean",
    },
    jsonValue: {
      baseName: "json_value",
      type: "{ [key: string]: any; }",
    },
    label: {
      baseName: "label",
      type: "string",
      required: true,
    },
    metadata: {
      baseName: "metadata",
      type: "{ [key: string]: any; }",
    },
    metricType: {
      baseName: "metric_type",
      type: "LLMObsMetricScoreType",
      required: true,
    },
    reasoning: {
      baseName: "reasoning",
      type: "string",
    },
    scoreValue: {
      baseName: "score_value",
      type: "number",
      format: "double",
    },
    spanId: {
      baseName: "span_id",
      type: "string",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    timestampMs: {
      baseName: "timestamp_ms",
      type: "number",
      required: true,
      format: "int64",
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
    return LLMObsExperimentMetric.attributeTypeMap;
  }

  public constructor() {}
}
