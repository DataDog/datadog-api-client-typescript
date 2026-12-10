/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHealthSummaryAttributes } from "./SecurityMonitoringRuleHealthSummaryAttributes";
import { SecurityMonitoringRuleHealthType } from "./SecurityMonitoringRuleHealthType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Health status of a rule.
 */
export class SecurityMonitoringRuleHealthSummaryData {
  /**
   * Attributes of the health status of a rule.
   */
  "attributes": SecurityMonitoringRuleHealthSummaryAttributes;
  /**
   * The ID of the rule health record.
   */
  "id": string;
  /**
   * The rule health resource type. The value is always `rule_health`.
   */
  "type": SecurityMonitoringRuleHealthType;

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
    attributes: {
      baseName: "attributes",
      type: "SecurityMonitoringRuleHealthSummaryAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityMonitoringRuleHealthType",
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
    return SecurityMonitoringRuleHealthSummaryData.attributeTypeMap;
  }

  public constructor() {}
}
