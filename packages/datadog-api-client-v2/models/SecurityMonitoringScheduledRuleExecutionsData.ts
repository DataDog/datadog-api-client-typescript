/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringScheduledRuleExecutionsAttributes } from "./SecurityMonitoringScheduledRuleExecutionsAttributes";
import { SecurityMonitoringScheduledRuleExecutionsType } from "./SecurityMonitoringScheduledRuleExecutionsType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The scheduled rule execution resource.
 */
export class SecurityMonitoringScheduledRuleExecutionsData {
  /**
   * Execution details for the scheduled rule.
   */
  "attributes": SecurityMonitoringScheduledRuleExecutionsAttributes;
  /**
   * The rule ID.
   */
  "id": string;
  /**
   * The scheduled rule executions resource type.
   */
  "type": SecurityMonitoringScheduledRuleExecutionsType;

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
      type: "SecurityMonitoringScheduledRuleExecutionsAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityMonitoringScheduledRuleExecutionsType",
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
    return SecurityMonitoringScheduledRuleExecutionsData.attributeTypeMap;
  }

  public constructor() {}
}
