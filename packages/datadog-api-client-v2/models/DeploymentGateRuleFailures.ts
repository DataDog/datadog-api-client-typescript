/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DeploymentGateRuleFailureEvidence } from "./DeploymentGateRuleFailureEvidence";
import { DeploymentGateRuleFailureMonitor } from "./DeploymentGateRuleFailureMonitor";
import { DeploymentGateRuleFailureNarrative } from "./DeploymentGateRuleFailureNarrative";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Rule failure details.
 */
export class DeploymentGateRuleFailures {
  /**
   * Supporting evidence items for a Bits Deployment Analysis rule failure.
   */
  "evidence"?: Array<DeploymentGateRuleFailureEvidence>;
  /**
   * Whether `evidence` or `relevant_signals` were truncated to stay within response size limits.
   */
  "evidenceTruncated"?: boolean;
  /**
   * Names of faulty APM resources.
   */
  "faultyApmResources": Array<string>;
  "monitors": Array<DeploymentGateRuleFailureMonitor>;
  "narratives": Array<DeploymentGateRuleFailureNarrative>;
  /**
   * Summaries of the signals that Bits Deployment Analysis found relevant to the rule evaluation.
   */
  "relevantSignals"?: Array<string>;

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
    evidence: {
      baseName: "evidence",
      type: "Array<DeploymentGateRuleFailureEvidence>",
    },
    evidenceTruncated: {
      baseName: "evidence_truncated",
      type: "boolean",
    },
    faultyApmResources: {
      baseName: "faulty_apm_resources",
      type: "Array<string>",
      required: true,
    },
    monitors: {
      baseName: "monitors",
      type: "Array<DeploymentGateRuleFailureMonitor>",
      required: true,
    },
    narratives: {
      baseName: "narratives",
      type: "Array<DeploymentGateRuleFailureNarrative>",
      required: true,
    },
    relevantSignals: {
      baseName: "relevant_signals",
      type: "Array<string>",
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
    return DeploymentGateRuleFailures.attributeTypeMap;
  }

  public constructor() {}
}
