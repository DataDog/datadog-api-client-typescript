/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGateFeedbackNotificationKind } from "./DeploymentGateFeedbackNotificationKind";
import { DeploymentGateFeedbackVerdict } from "./DeploymentGateFeedbackVerdict";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for using `verdict` to create feedback on a deployment gate evaluation or one of its rule evaluations.
 */
export class CreateDeploymentGateEvaluationFeedbackWithVerdictAttributes {
  /**
   * Optional free-text explanation for the verdict. The comment must be 2000 characters or fewer and must not contain NUL characters.
   */
  "comment"?: string;
  /**
   * Notification context associated with the feedback.
   * - `blocking`: A blocking gate evaluation failure.
   * - `dry_run`: A gate evaluated in dry-run mode.
   * - `shadow`: A shadow rule evaluation.
   * - `dry_run_rule_failure`: A dry-run rule failure on an evaluation where the gate itself did not fail.
   */
  "notificationKind"?: DeploymentGateFeedbackNotificationKind;
  /**
   * Rule evaluation UUID belonging to the gate evaluation. Omit for gate-level feedback.
   */
  "ruleEvaluationId"?: string;
  /**
   * User verdict on whether the gate or rule evaluation outcome was correct.
   * - `correct`: The evaluation outcome was accurate.
   * - `incorrect`: The evaluation outcome was wrong (for example, a false positive or false negative).
   */
  "verdict": DeploymentGateFeedbackVerdict;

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
    comment: {
      baseName: "comment",
      type: "string",
    },
    notificationKind: {
      baseName: "notification_kind",
      type: "DeploymentGateFeedbackNotificationKind",
    },
    ruleEvaluationId: {
      baseName: "rule_evaluation_id",
      type: "string",
      format: "uuid",
    },
    verdict: {
      baseName: "verdict",
      type: "DeploymentGateFeedbackVerdict",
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
    return CreateDeploymentGateEvaluationFeedbackWithVerdictAttributes.attributeTypeMap;
  }

  public constructor() {}
}
