/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentInvestigationContextKnowledge } from "./SecurityAgentInvestigationContextKnowledge";
import { SecurityAgentInvestigationKeyEntities } from "./SecurityAgentInvestigationKeyEntities";
import { SecurityAgentInvestigationKeyEvidence } from "./SecurityAgentInvestigationKeyEvidence";
import { SecurityAgentInvestigationProcessLineage } from "./SecurityAgentInvestigationProcessLineage";
import { SecurityAgentInvestigationResponseSuggestions } from "./SecurityAgentInvestigationResponseSuggestions";
import { SecurityAgentInvestigationSignal } from "./SecurityAgentInvestigationSignal";
import { SecurityAgentInvestigationSignalOccurrences } from "./SecurityAgentInvestigationSignalOccurrences";
import { SecurityAgentInvestigationState } from "./SecurityAgentInvestigationState";
import { SecurityAgentInvestigationStep } from "./SecurityAgentInvestigationStep";
import { SecurityAgentInvestigationStepDetail } from "./SecurityAgentInvestigationStepDetail";
import { SecurityAgentInvestigationVerdict } from "./SecurityAgentInvestigationVerdict";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an investigation. When `fields[investigations]` is set, only listed attributes are returned.
 * Attributes the investigation doesn't have yet are absent.
 */
export class SecurityAgentInvestigationAttributes {
  /**
   * Summary of the investigation's findings.
   */
  "conclusion"?: string;
  /**
   * The organization's context knowledge that the verdict relied on. Only returned when requested in
   * `fields[investigations]`.
   */
  "contextKnowledge"?: Array<SecurityAgentInvestigationContextKnowledge>;
  /**
   * When the investigation started.
   */
  "createdAt"?: Date;
  /**
   * The entities the investigation found, by role.
   */
  "keyEntities"?: SecurityAgentInvestigationKeyEntities;
  /**
   * The evidence the verdict rests on.
   */
  "keyEvidence"?: Array<SecurityAgentInvestigationKeyEvidence>;
  /**
   * Process trees around the processes the alert was raised on, for endpoint detection signals. Only
   * returned when requested in `fields[investigations]`.
   */
  "processLineage"?: Array<SecurityAgentInvestigationProcessLineage>;
  /**
   * Suggested responses to the signal.
   */
  "responseSuggestions"?: SecurityAgentInvestigationResponseSuggestions;
  /**
   * ID of the detection rule that generated the signal.
   */
  "ruleId"?: string;
  /**
   * Summary of the signal the investigation is about.
   */
  "signal"?: SecurityAgentInvestigationSignal;
  /**
   * ID of the signal, in its V1 form.
   */
  "signalId"?: string;
  /**
   * Signals the same detection rule generated in the 30 days up to the investigation, including this one.
   * Absent when the count is unavailable.
   */
  "signalOccurrences"?: SecurityAgentInvestigationSignalOccurrences;
  /**
   * State of the investigation: `investigating` while it runs, `completed` after it has a result, or `failed`
   * when it produced no result before its timeout.
   */
  "state"?: SecurityAgentInvestigationState;
  /**
   * The full analysis of each step and the entities it looked at, in the order of `steps`. Only returned
   * when requested in `fields[investigations]`.
   */
  "stepDetails"?: Array<SecurityAgentInvestigationStepDetail>;
  /**
   * The steps of the investigation, in order.
   */
  "steps"?: Array<SecurityAgentInvestigationStep>;
  /**
   * When the investigation last changed.
   */
  "updatedAt"?: Date;
  /**
   * Verdict of the investigation. Only completed investigations have one.
   */
  "verdict"?: SecurityAgentInvestigationVerdict;
  /**
   * Subcategory of the verdict, such as `sample_or_testing_activity` or `spam`. Absent when none applies,
   * or when it only repeats the verdict.
   */
  "verdictCategory"?: string;
  /**
   * The full reasoning behind the verdict. Only returned when requested in `fields[investigations]`.
   */
  "verdictReasoning"?: string;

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
    conclusion: {
      baseName: "conclusion",
      type: "string",
    },
    contextKnowledge: {
      baseName: "context_knowledge",
      type: "Array<SecurityAgentInvestigationContextKnowledge>",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    keyEntities: {
      baseName: "key_entities",
      type: "SecurityAgentInvestigationKeyEntities",
    },
    keyEvidence: {
      baseName: "key_evidence",
      type: "Array<SecurityAgentInvestigationKeyEvidence>",
    },
    processLineage: {
      baseName: "process_lineage",
      type: "Array<SecurityAgentInvestigationProcessLineage>",
    },
    responseSuggestions: {
      baseName: "response_suggestions",
      type: "SecurityAgentInvestigationResponseSuggestions",
    },
    ruleId: {
      baseName: "rule_id",
      type: "string",
    },
    signal: {
      baseName: "signal",
      type: "SecurityAgentInvestigationSignal",
    },
    signalId: {
      baseName: "signal_id",
      type: "string",
    },
    signalOccurrences: {
      baseName: "signal_occurrences",
      type: "SecurityAgentInvestigationSignalOccurrences",
    },
    state: {
      baseName: "state",
      type: "SecurityAgentInvestigationState",
    },
    stepDetails: {
      baseName: "step_details",
      type: "Array<SecurityAgentInvestigationStepDetail>",
    },
    steps: {
      baseName: "steps",
      type: "Array<SecurityAgentInvestigationStep>",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
    },
    verdict: {
      baseName: "verdict",
      type: "SecurityAgentInvestigationVerdict",
    },
    verdictCategory: {
      baseName: "verdict_category",
      type: "string",
    },
    verdictReasoning: {
      baseName: "verdict_reasoning",
      type: "string",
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
    return SecurityAgentInvestigationAttributes.attributeTypeMap;
  }

  public constructor() {}
}
