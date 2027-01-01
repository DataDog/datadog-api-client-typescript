/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CreateDeploymentGateEvaluationFeedbackData } from "./CreateDeploymentGateEvaluationFeedbackData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request payload for creating deployment gate evaluation feedback.
 */
export class CreateDeploymentGateEvaluationFeedbackRequest {
  /**
   * JSON:API data payload for creating deployment gate evaluation feedback.
   */
  "data": CreateDeploymentGateEvaluationFeedbackData;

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
    data: {
      baseName: "data",
      type: "CreateDeploymentGateEvaluationFeedbackData",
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
    return CreateDeploymentGateEvaluationFeedbackRequest.attributeTypeMap;
  }

  public constructor() {}
}
