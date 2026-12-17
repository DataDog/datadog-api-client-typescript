/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHealthFieldGates } from "./SecurityMonitoringRuleHealthFieldGates";
import { SecurityMonitoringRuleHealthFieldPresenceStatus } from "./SecurityMonitoringRuleHealthFieldPresenceStatus";
import { SecurityMonitoringRuleHealthLogCount } from "./SecurityMonitoringRuleHealthLogCount";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The presence of a field the rule's queries rely on, within a scope.
 */
export class SecurityMonitoringRuleHealthFieldPresence {
  /**
   * The name of the field.
   */
  "fieldName": string;
  /**
   * The field value the rule's query matches, as it appears in logs. Only present when the query matches a value.
   */
  "fieldValue"?: string;
  /**
   * The drift gates evaluated on the field, each `true` when the gate fired. Only present when
   * `includeFieldGates` is `true`.
   */
  "gates"?: SecurityMonitoringRuleHealthFieldGates;
  /**
   * The number of logs containing the field in the latest evaluation. Only present when available.
   */
  "logCount"?: Int64;
  /**
   * The field's daily log counts over the last 30 days, in ascending date order. Days
   * without data are omitted. Only present when `includeLogCounts` is `true`.
   */
  "logCounts"?: Array<SecurityMonitoringRuleHealthLogCount>;
  /**
   * The rate at which the field is present in the scope's logs. Only present when available.
   */
  "presenceRate"?: number;
  /**
   * The relative change between `logCount` and the field's 29-day baseline average log count,
   * or `null` if either value is missing.
   */
  "presenceRateChange": number | null;
  /**
   * The log scope the field presence is measured in, as a `source`, `service`, or `@ocsf.class_uid`
   * query, such as `source:cloudtrail`.
   */
  "scope": string;
  /**
   * The presence status of a field.
   * - `MONITORING`: no issue was found with the field.
   * - `DRIFTING`: the field's log volume drifted from its baseline.
   * - `TRAILING_SILENCE`: the field stopped appearing in recent logs.
   * - `NO_MATCHES`: the field did not appear in any log of the period.
   * - `UNSUPPORTED`: the field has no presence data.
   */
  "status": SecurityMonitoringRuleHealthFieldPresenceStatus;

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
    fieldName: {
      baseName: "fieldName",
      type: "string",
      required: true,
    },
    fieldValue: {
      baseName: "fieldValue",
      type: "string",
    },
    gates: {
      baseName: "gates",
      type: "SecurityMonitoringRuleHealthFieldGates",
    },
    logCount: {
      baseName: "logCount",
      type: "number",
      format: "int64",
    },
    logCounts: {
      baseName: "logCounts",
      type: "Array<SecurityMonitoringRuleHealthLogCount>",
    },
    presenceRate: {
      baseName: "presenceRate",
      type: "number",
      format: "double",
    },
    presenceRateChange: {
      baseName: "presenceRateChange",
      type: "number",
      required: true,
      format: "double",
    },
    scope: {
      baseName: "scope",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "SecurityMonitoringRuleHealthFieldPresenceStatus",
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
    return SecurityMonitoringRuleHealthFieldPresence.attributeTypeMap;
  }

  public constructor() {}
}
