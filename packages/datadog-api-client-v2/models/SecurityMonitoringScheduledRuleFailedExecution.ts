/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringScheduledRuleFailureReason } from "./SecurityMonitoringScheduledRuleFailureReason";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A failure from the rule's execution history.
 */
export class SecurityMonitoringScheduledRuleFailedExecution {
  /**
   * The time of the failure, in milliseconds since the Unix epoch.
   */
  "failedAt": Int64;
  /**
   * The failure category. `rule_configuration` means the rule, or the dataset it references, can't run as written. `query_result_too_large` means the query result is too large. `internal_error` means an internal error occurred, usually temporary. `unknown` means the failure details are unavailable, for example because they aged out of the history.
   */
  "failureReason": SecurityMonitoringScheduledRuleFailureReason;
  /**
   * A message about the failure.
   */
  "hint": string;
  /**
   * The compatible version of the rule when the execution failed. Compare with `currentRuleCompatibleVersion` to see whether the failure occurred on the current version.
   */
  "ruleCompatibleVersion": Int64;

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
    failedAt: {
      baseName: "failedAt",
      type: "number",
      required: true,
      format: "int64",
    },
    failureReason: {
      baseName: "failureReason",
      type: "SecurityMonitoringScheduledRuleFailureReason",
      required: true,
    },
    hint: {
      baseName: "hint",
      type: "string",
      required: true,
    },
    ruleCompatibleVersion: {
      baseName: "ruleCompatibleVersion",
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
    return SecurityMonitoringScheduledRuleFailedExecution.attributeTypeMap;
  }

  public constructor() {}
}
