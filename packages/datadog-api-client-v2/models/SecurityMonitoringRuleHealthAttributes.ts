/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHealthFieldPresence } from "./SecurityMonitoringRuleHealthFieldPresence";
import { SecurityMonitoringRuleHealthStatus } from "./SecurityMonitoringRuleHealthStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of the health detail of a rule.
 */
export class SecurityMonitoringRuleHealthAttributes {
  /**
   * The note of the hygiene action that overrides the status, or `null` if no action overrides it.
   */
  "actionNote": string | null;
  /**
   * The presence of each field the rule's queries rely on.
   */
  "fieldPresence": Array<SecurityMonitoringRuleHealthFieldPresence>;
  /**
   * The time the rule health was last evaluated, as a Unix timestamp in milliseconds.
   */
  "lastEvaluatedAt": Int64;
  /**
   * The detection rule's compatible version that the health data was computed for: the version of
   * the rule at which its detection logic last changed. Updates that only change the rule's name,
   * message, tags, or notifications do not change this value.
   */
  "ruleCompatibleVersion": Int64;
  /**
   * The ID of the detection rule.
   */
  "ruleId": string;
  /**
   * The health status of a rule.
   * - `UNSUPPORTED`: the rule has no health data.
   * - `MONITORING`: no issue was found with the fields the rule relies on.
   * - `NEEDS_ATTENTION`: one or more fields the rule relies on show an issue.
   * - `MUTED`: a `MUTED` hygiene action overrides the status, for 30 days.
   * - `ACK`: an `ACK` hygiene action overrides the status, until the rule's detection logic changes and the rule has health data for the new version. Updates that only change the rule's name, message, tags, or notifications do not end an `ACK`.
   */
  "status": SecurityMonitoringRuleHealthStatus;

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
    actionNote: {
      baseName: "actionNote",
      type: "string",
      required: true,
    },
    fieldPresence: {
      baseName: "fieldPresence",
      type: "Array<SecurityMonitoringRuleHealthFieldPresence>",
      required: true,
    },
    lastEvaluatedAt: {
      baseName: "lastEvaluatedAt",
      type: "number",
      required: true,
      format: "int64",
    },
    ruleCompatibleVersion: {
      baseName: "ruleCompatibleVersion",
      type: "number",
      required: true,
      format: "int64",
    },
    ruleId: {
      baseName: "ruleId",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "SecurityMonitoringRuleHealthStatus",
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
    return SecurityMonitoringRuleHealthAttributes.attributeTypeMap;
  }

  public constructor() {}
}
