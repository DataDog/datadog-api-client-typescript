/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Error information for an evaluation that failed or was skipped.
 */
export class LLMObsSpanEvaluationMetricError {
  /**
   * A description of the error. This may include reasons the evaluation was skipped or an error message generated while running the evaluation.
   */
  "message"?: string;
  /**
   * The steps required to resolve the error.
   */
  "recommendedResolution"?: string;
  /**
   * The stack trace associated with the evaluation error.
   */
  "stack"?: string;
  /**
   * The error category. One of a fixed set of reasons indicating why the evaluation was skipped or failed.
   */
  "type"?: string;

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
    message: {
      baseName: "message",
      type: "string",
    },
    recommendedResolution: {
      baseName: "recommended_resolution",
      type: "string",
    },
    stack: {
      baseName: "stack",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "string",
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
    return LLMObsSpanEvaluationMetricError.attributeTypeMap;
  }

  public constructor() {}
}
