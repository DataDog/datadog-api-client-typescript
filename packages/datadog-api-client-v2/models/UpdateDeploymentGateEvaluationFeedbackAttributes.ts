/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGateFeedbackLegacyValue } from "./DeploymentGateFeedbackLegacyValue";
import { DeploymentGateFeedbackVerdict } from "./DeploymentGateFeedbackVerdict";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for updating existing deployment gate evaluation feedback.
 * At least one of `verdict` (or legacy `feedback`) or `comment` must be provided.
 */
export class UpdateDeploymentGateEvaluationFeedbackAttributes {
  /**
   * Updated free-text comment. The comment must be 2000 characters or fewer and must not contain NUL characters.
   * Pass an empty string to clear the existing comment. Omit the field or pass `null` to leave the comment unchanged.
   */
  "comment"?: string;
  /**
   * Legacy feedback alias accepted when `verdict` is omitted.
   * - `accurate`: Maps to `correct`.
   * - `false_positive`: Maps to `incorrect`.
   */
  "feedback"?: DeploymentGateFeedbackLegacyValue;
  /**
   * User verdict on whether the gate or rule evaluation outcome was correct.
   * - `correct`: The evaluation outcome was accurate.
   * - `incorrect`: The evaluation outcome was wrong (for example, a false positive or false negative).
   */
  "verdict"?: DeploymentGateFeedbackVerdict;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    comment: {
      baseName: "comment",
      type: "string",
    },
    feedback: {
      baseName: "feedback",
      type: "DeploymentGateFeedbackLegacyValue",
    },
    verdict: {
      baseName: "verdict",
      type: "DeploymentGateFeedbackVerdict",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return UpdateDeploymentGateEvaluationFeedbackAttributes.attributeTypeMap;
  }

  public constructor() {}
}
