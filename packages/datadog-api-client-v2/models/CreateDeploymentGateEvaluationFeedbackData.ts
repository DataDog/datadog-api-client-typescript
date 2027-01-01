/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CreateDeploymentGateEvaluationFeedbackAttributes } from "./CreateDeploymentGateEvaluationFeedbackAttributes";
import { DeploymentGateEvaluationFeedbackRequestDataType } from "./DeploymentGateEvaluationFeedbackRequestDataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * JSON:API data payload for creating deployment gate evaluation feedback.
 */
export class CreateDeploymentGateEvaluationFeedbackData {
  /**
   * Attributes for creating feedback on a deployment gate evaluation or one of its rule evaluations.
   */
  "attributes": CreateDeploymentGateEvaluationFeedbackAttributes;
  /**
   * Optional client-supplied JSON:API resource identifier. Ignored by the server; a new UUID is generated for the created feedback record.
   */
  "id"?: string;
  /**
   * JSON:API type for creating deployment gate evaluation feedback.
   */
  "type": DeploymentGateEvaluationFeedbackRequestDataType;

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
    attributes: {
      baseName: "attributes",
      type: "CreateDeploymentGateEvaluationFeedbackAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "DeploymentGateEvaluationFeedbackRequestDataType",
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
    return CreateDeploymentGateEvaluationFeedbackData.attributeTypeMap;
  }

  public constructor() {}
}
