/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGateFeedbackNotificationKind } from "./DeploymentGateFeedbackNotificationKind";
import { DeploymentGateFeedbackVerdict } from "./DeploymentGateFeedbackVerdict";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a deployment gate evaluation feedback record.
 */
export class DeploymentGateFeedbackAttributes {
  /**
   * Derived classification from the outcome and verdict (`true_positive`, `false_positive`, `true_negative`,
   * or `false_negative`). Empty on legacy records without an outcome snapshot.
   */
  "classification": string;
  /**
   * Free-text comment provided with the feedback. Empty when no comment was supplied.
   */
  "comment": string;
  /**
   * Whether the evaluated gate or rule was running in dry-run mode.
   */
  "dryRun": boolean;
  /**
   * Environment evaluated by the deployment gate.
   */
  "env": string;
  /**
   * Gate evaluation UUID that this feedback targets.
   */
  "gateEvaluationId": string;
  /**
   * Configured deployment gate UUID. Null for just-in-time evaluations.
   */
  "gateId": string | null;
  /**
   * Whether the feedback was submitted by the authenticated user. Only the author can edit their feedback.
   */
  "isOwn": boolean;
  /**
   * Notification context associated with the feedback.
   * - `blocking`: A blocking gate evaluation failure.
   * - `dry_run`: A gate evaluated in dry-run mode.
   * - `shadow`: A shadow rule evaluation.
   * - `dry_run_rule_failure`: A dry-run rule failure on an evaluation where the gate itself did not fail.
   */
  "notificationKind": DeploymentGateFeedbackNotificationKind;
  /**
   * Recorded evaluation outcome at the time of feedback (`pass` or `fail`, or empty on legacy records without
   * an outcome snapshot).
   */
  "outcomeStatus": string;
  /**
   * Timestamp when the feedback was created.
   */
  "respondedAt": Date;
  /**
   * UUID of the Datadog user who submitted the feedback.
   */
  "responderUuid": string;
  /**
   * Rule evaluation UUID for per-rule feedback. Null for gate-level feedback.
   */
  "ruleEvaluationId": string | null;
  /**
   * Configured deployment rule UUID. Null for gate-level feedback or just-in-time rule evaluations.
   */
  "ruleId": string | null;
  /**
   * Rule type for per-rule feedback (for example, `monitor`, `faulty_deployment_detection`, or
   * `bits_deployment_analysis`). Empty for gate-level feedback.
   */
  "ruleType": string;
  /**
   * Service evaluated by the deployment gate.
   */
  "service": string;
  /**
   * Timestamp when the feedback was last updated. Null if never updated.
   */
  "updatedAt": Date | null;
  /**
   * User verdict on whether the gate or rule evaluation outcome was correct.
   * - `correct`: The evaluation outcome was accurate.
   * - `incorrect`: The evaluation outcome was wrong (for example, a false positive or false negative).
   */
  "verdict": DeploymentGateFeedbackVerdict;
  /**
   * Evaluated deployment version. Empty when no version was provided.
   */
  "version": string;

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
    classification: {
      baseName: "classification",
      type: "string",
      required: true,
    },
    comment: {
      baseName: "comment",
      type: "string",
      required: true,
    },
    dryRun: {
      baseName: "dry_run",
      type: "boolean",
      required: true,
    },
    env: {
      baseName: "env",
      type: "string",
      required: true,
    },
    gateEvaluationId: {
      baseName: "gate_evaluation_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    gateId: {
      baseName: "gate_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    isOwn: {
      baseName: "is_own",
      type: "boolean",
      required: true,
    },
    notificationKind: {
      baseName: "notification_kind",
      type: "DeploymentGateFeedbackNotificationKind",
      required: true,
    },
    outcomeStatus: {
      baseName: "outcome_status",
      type: "string",
      required: true,
    },
    respondedAt: {
      baseName: "responded_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    responderUuid: {
      baseName: "responder_uuid",
      type: "string",
      required: true,
      format: "uuid",
    },
    ruleEvaluationId: {
      baseName: "rule_evaluation_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    ruleId: {
      baseName: "rule_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    ruleType: {
      baseName: "rule_type",
      type: "string",
      required: true,
    },
    service: {
      baseName: "service",
      type: "string",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    verdict: {
      baseName: "verdict",
      type: "DeploymentGateFeedbackVerdict",
      required: true,
    },
    version: {
      baseName: "version",
      type: "string",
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
    return DeploymentGateFeedbackAttributes.attributeTypeMap;
  }

  public constructor() {}
}
