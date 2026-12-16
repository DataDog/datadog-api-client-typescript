/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGatesRuleRecommendationAction } from "./DeploymentGatesRuleRecommendationAction";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The follow-up action suggested for a failed Bits Deployment Analysis rule.
 * Only set when a Bits Deployment Analysis rule fails, including in dry-run mode.
 * Recommendations from dry-run rules or gates are informational; check both
 * the rule-level and gate-level `dry_run` flags before acting on the action.
 */
export class DeploymentGatesRuleRecommendation {
  /**
   * The suggested follow-up action.
   * - `rollback`: Roll the deployment back.
   * - `roll_forward`: Keep the deployment and ship a fix forward.
   * - `none`: No appropriate follow-up could be identified.
   */
  "action": DeploymentGatesRuleRecommendationAction;
  /**
   * Why the action is recommended.
   */
  "rationale": string;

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
      type: "DeploymentGatesRuleRecommendationAction",
      required: true,
    },
    rationale: {
      baseName: "rationale",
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
    return DeploymentGatesRuleRecommendation.attributeTypeMap;
  }

  public constructor() {}
}
