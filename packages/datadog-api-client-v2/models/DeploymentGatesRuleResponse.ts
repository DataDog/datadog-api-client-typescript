/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGateRuleFailureEvidence } from "./DeploymentGateRuleFailureEvidence";
import { DeploymentGatesEvaluationResultResponseAttributesGateStatus } from "./DeploymentGatesEvaluationResultResponseAttributesGateStatus";
import { DeploymentGatesRuleRecommendation } from "./DeploymentGatesRuleRecommendation";
import { DeploymentGatesRuleRootCause } from "./DeploymentGatesRuleRootCause";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The result of a single rule evaluation.
 */
export class DeploymentGatesRuleResponse {
  /**
   * Whether this rule was evaluated in dry-run mode.
   */
  "dryRun"?: boolean;
  /**
   * Supporting evidence items for a Bits Deployment Analysis rule failure.
   */
  "evidence"?: Array<DeploymentGateRuleFailureEvidence>;
  /**
   * The name of the rule.
   */
  "name"?: string;
  /**
   * The reason for the rule result, if applicable.
   */
  "reason"?: string;
  /**
   * The follow-up action suggested for a failed Bits Deployment Analysis rule.
   * Only set when a Bits Deployment Analysis rule fails, including in dry-run mode.
   * Recommendations from dry-run rules or gates are informational; check both
   * the rule-level and gate-level `dry_run` flags before acting on the action.
   */
  "recommendation"?: DeploymentGatesRuleRecommendation;
  /**
   * Summaries of the signals that Bits Deployment Analysis found relevant to the rule evaluation.
   */
  "relevantSignals"?: Array<string>;
  /**
   * The causes of a failed Bits Deployment Analysis rule, as attributed by the evaluation.
   * Only set when a Bits Deployment Analysis rule fails and names at least one cause.
   */
  "rootCause"?: Array<DeploymentGatesRuleRootCause>;
  /**
   * The recorded result of a gate or rule evaluation.
   * - `in_progress`: The evaluation is still running.
   * - `pass`: All rules passed successfully.
   * - `fail`: One or more rules did not pass.
   */
  "status"?: DeploymentGatesEvaluationResultResponseAttributesGateStatus;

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
    dryRun: {
      baseName: "dry_run",
      type: "boolean",
    },
    evidence: {
      baseName: "evidence",
      type: "Array<DeploymentGateRuleFailureEvidence>",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    reason: {
      baseName: "reason",
      type: "string",
    },
    recommendation: {
      baseName: "recommendation",
      type: "DeploymentGatesRuleRecommendation",
    },
    relevantSignals: {
      baseName: "relevant_signals",
      type: "Array<string>",
    },
    rootCause: {
      baseName: "root_cause",
      type: "Array<DeploymentGatesRuleRootCause>",
    },
    status: {
      baseName: "status",
      type: "DeploymentGatesEvaluationResultResponseAttributesGateStatus",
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
    return DeploymentGatesRuleResponse.attributeTypeMap;
  }

  public constructor() {}
}
