/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGateFeedbackLegacyValue } from "./DeploymentGateFeedbackLegacyValue";
import { DeploymentGateFeedbackNotificationKind } from "./DeploymentGateFeedbackNotificationKind";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for using the legacy `feedback` field to create feedback on a deployment gate evaluation or one of its rule evaluations.
 */
export class CreateDeploymentGateEvaluationFeedbackWithLegacyAttributes {
  /**
   * Optional free-text explanation for the verdict. The comment must be 2000 characters or fewer and must not contain NUL characters.
   */
  "comment"?: string;
  /**
   * Legacy feedback alias accepted when `verdict` is omitted.
   * - `accurate`: Maps to `correct`.
   * - `false_positive`: Maps to `incorrect`.
   */
  "feedback": DeploymentGateFeedbackLegacyValue;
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
      required: true,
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
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CreateDeploymentGateEvaluationFeedbackWithLegacyAttributes.attributeTypeMap;
  }

  public constructor() {}
}
