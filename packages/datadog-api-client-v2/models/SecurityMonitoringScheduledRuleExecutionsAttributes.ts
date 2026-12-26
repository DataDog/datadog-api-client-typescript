/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringScheduledRuleExecutionCount } from "./SecurityMonitoringScheduledRuleExecutionCount";
import { SecurityMonitoringScheduledRuleFailedExecution } from "./SecurityMonitoringScheduledRuleFailedExecution";
import { SecurityMonitoringScheduledRuleLastStatus } from "./SecurityMonitoringScheduledRuleLastStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Execution details for the scheduled rule.
 */
export class SecurityMonitoringScheduledRuleExecutionsAttributes {
  /**
   * The current compatible version of the rule, as returned in `compatibleVersion` by `GET /api/v2/security_monitoring/rules/{rule_id}`. Updates that only change the name, message, tags, or notifications do not change this value.
   */
  "currentRuleCompatibleVersion": Int64;
  /**
   * Recorded execution outcomes on the current compatible version for today and the previous 13 UTC dates.
   */
  "executionCount": SecurityMonitoringScheduledRuleExecutionCount;
  /**
   * Up to 100 failures across compatible versions, newest first. Empty if no failure history is available.
   */
  "failedExecutions": Array<SecurityMonitoringScheduledRuleFailedExecution>;
  /**
   * The time of the most recent completed execution on the current compatible version, in milliseconds since the Unix epoch. Null if none is recorded.
   */
  "lastExecutionAt": Int64 | null;
  /**
   * The most recent completed execution's status on the current compatible version. Null if no execution is recorded for that version.
   */
  "lastStatus": SecurityMonitoringScheduledRuleLastStatus | null;
  /**
   * The time of the most recent execution recorded as successful on the current compatible version, in milliseconds since the Unix epoch. Null if none is recorded.
   */
  "lastSucceededAt": Int64 | null;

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
    currentRuleCompatibleVersion: {
      baseName: "currentRuleCompatibleVersion",
      type: "number",
      required: true,
      format: "int64",
    },
    executionCount: {
      baseName: "executionCount",
      type: "SecurityMonitoringScheduledRuleExecutionCount",
      required: true,
    },
    failedExecutions: {
      baseName: "failedExecutions",
      type: "Array<SecurityMonitoringScheduledRuleFailedExecution>",
      required: true,
    },
    lastExecutionAt: {
      baseName: "lastExecutionAt",
      type: "number",
      required: true,
      format: "int64",
    },
    lastStatus: {
      baseName: "lastStatus",
      type: "SecurityMonitoringScheduledRuleLastStatus",
      required: true,
    },
    lastSucceededAt: {
      baseName: "lastSucceededAt",
      type: "number",
      required: true,
      format: "int64",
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
    return SecurityMonitoringScheduledRuleExecutionsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
