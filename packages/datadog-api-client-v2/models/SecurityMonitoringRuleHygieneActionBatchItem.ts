/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHygieneActionType } from "./SecurityMonitoringRuleHygieneActionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A hygiene action to record on a rule.
 */
export class SecurityMonitoringRuleHygieneActionBatchItem {
  /**
   * A hygiene action on a rule.
   * - `MUTED`: overrides the rule's health status for 30 days.
   * - `ACK`: overrides the rule's health status until the rule's detection logic changes and the rule has health data for the new version. Updates that only change the rule's name, message, tags, or notifications do not end an `ACK`.
   * - `NO_ACTION`: clears any previous override.
   */
  "action": SecurityMonitoringRuleHygieneActionType;
  /**
   * A note explaining the action.
   */
  "note"?: string;
  /**
   * The ID of the detection rule.
   */
  "ruleId": string;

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
      type: "SecurityMonitoringRuleHygieneActionType",
      required: true,
    },
    note: {
      baseName: "note",
      type: "string",
    },
    ruleId: {
      baseName: "ruleId",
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
    return SecurityMonitoringRuleHygieneActionBatchItem.attributeTypeMap;
  }

  public constructor() {}
}
