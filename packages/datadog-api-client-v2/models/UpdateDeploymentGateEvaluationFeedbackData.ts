/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGateFeedbackDataType } from "./DeploymentGateFeedbackDataType";
import { UpdateDeploymentGateEvaluationFeedbackAttributes } from "./UpdateDeploymentGateEvaluationFeedbackAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * JSON:API data payload for updating deployment gate evaluation feedback.
 */
export class UpdateDeploymentGateEvaluationFeedbackData {
  /**
   * Attributes for updating existing deployment gate evaluation feedback.
   * At least one of `verdict` (or legacy `feedback`) or `comment` must be provided.
   */
  "attributes": UpdateDeploymentGateEvaluationFeedbackAttributes;
  /**
   * Feedback UUID matching the `feedback_id` path parameter.
   */
  "id": string;
  /**
   * JSON:API type for deployment gate evaluation feedback.
   */
  "type": DeploymentGateFeedbackDataType;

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
      type: "UpdateDeploymentGateEvaluationFeedbackAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "DeploymentGateFeedbackDataType",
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
    return UpdateDeploymentGateEvaluationFeedbackData.attributeTypeMap;
  }

  public constructor() {}
}
