/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsSpanEvaluationMetricError } from "./LLMObsSpanEvaluationMetricError";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * An evaluation metric associated with an Agent Observability span.
 */
export class LLMObsSpanEvaluationMetric {
  /**
   * Action taken based on the evaluation result.
   */
  "action"?: string;
  /**
   * Assessment result (e.g., pass or fail).
   */
  "assessment"?: string;
  /**
   * Error information for an evaluation that failed or was skipped.
   */
  "error"?: LLMObsSpanEvaluationMetricError;
  /**
   * Type of the evaluation metric (e.g., score, categorical, boolean).
   */
  "evalMetricType"?: string;
  /**
   * Granularity of the evaluation (e.g., span, trace, session).
   */
  "evalScope"?: string;
  /**
   * Version of the custom evaluator configuration that produced this result.
   */
  "evalVersion"?: string;
  /**
   * Whether a higher numeric score is better. Absent when the metric has no score direction.
   */
  "higherIsBetter"?: boolean;
  /**
   * Raw output from the LLM call used to determine the evaluation result.
   */
  "llmOutput"?: string;
  /**
   * Arbitrary JSON data associated with the evaluation.
   */
  "metadata"?: { [key: string]: any };
  /**
   * Human-readable reasoning for the evaluation result.
   */
  "reasoning"?: string;
  /**
   * Status of the evaluation execution.
   */
  "status"?: string;
  /**
   * Tags associated with the evaluation metric.
   */
  "tags"?: Array<string>;
  /**
   * Value of the evaluation result.
   */
  "value"?: any;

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
    action: {
      baseName: "action",
      type: "string",
    },
    assessment: {
      baseName: "assessment",
      type: "string",
    },
    error: {
      baseName: "error",
      type: "LLMObsSpanEvaluationMetricError",
    },
    evalMetricType: {
      baseName: "eval_metric_type",
      type: "string",
    },
    evalScope: {
      baseName: "eval_scope",
      type: "string",
    },
    evalVersion: {
      baseName: "eval_version",
      type: "string",
    },
    higherIsBetter: {
      baseName: "higher_is_better",
      type: "boolean",
    },
    llmOutput: {
      baseName: "llm_output",
      type: "string",
    },
    metadata: {
      baseName: "metadata",
      type: "{ [key: string]: any; }",
    },
    reasoning: {
      baseName: "reasoning",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "string",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    value: {
      baseName: "value",
      type: "any",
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
    return LLMObsSpanEvaluationMetric.attributeTypeMap;
  }

  public constructor() {}
}
