/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHygieneActionType } from "./SecurityMonitoringRuleHygieneActionType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of the hygiene action of a rule.
 */
export class SecurityMonitoringRuleHygieneActionAttributes {
  /**
   * A hygiene action on a rule.
   * - `MUTED`: overrides the rule's health status for 30 days.
   * - `ACK`: overrides the rule's health status until the rule's detection logic changes and the rule has health data for the new version. Updates that only change the rule's name, message, tags, or notifications do not end an `ACK`.
   * - `NO_ACTION`: clears any previous override.
   */
  "action": SecurityMonitoringRuleHygieneActionType;
  /**
   * The ID of the user who recorded the action. Not present when the rule has no recorded action.
   */
  "actionAuthorId"?: string;
  /**
   * The ID of the recorded action. Not present when the rule has no recorded action.
   */
  "actionId"?: string;
  /**
   * The rule compatible version of the rule when the action was recorded.
   */
  "appliesToRuleCompatibleVersion": Int64;
  /**
   * The time the action was recorded, as a Unix timestamp in milliseconds. Not present when the rule has no recorded action.
   */
  "createdAt"?: Int64;
  /**
   * The note explaining the action. Empty when no note was given.
   */
  "note": string;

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
    actionAuthorId: {
      baseName: "actionAuthorId",
      type: "string",
    },
    actionId: {
      baseName: "actionId",
      type: "string",
    },
    appliesToRuleCompatibleVersion: {
      baseName: "appliesToRuleCompatibleVersion",
      type: "number",
      required: true,
      format: "int64",
    },
    createdAt: {
      baseName: "createdAt",
      type: "number",
      format: "int64",
    },
    note: {
      baseName: "note",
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
    return SecurityMonitoringRuleHygieneActionAttributes.attributeTypeMap;
  }

  public constructor() {}
}
