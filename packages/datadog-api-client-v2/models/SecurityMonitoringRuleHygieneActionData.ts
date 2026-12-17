/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHygieneActionAttributes } from "./SecurityMonitoringRuleHygieneActionAttributes";
import { SecurityMonitoringRuleHygieneActionResourceType } from "./SecurityMonitoringRuleHygieneActionResourceType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Hygiene action of a rule.
 */
export class SecurityMonitoringRuleHygieneActionData {
  /**
   * Attributes of the hygiene action of a rule.
   */
  "attributes": SecurityMonitoringRuleHygieneActionAttributes;
  /**
   * The ID of the detection rule.
   */
  "id": string;
  /**
   * The rule hygiene action resource type. The value is always `rule_hygiene_action`.
   */
  "type": SecurityMonitoringRuleHygieneActionResourceType;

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
      type: "SecurityMonitoringRuleHygieneActionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityMonitoringRuleHygieneActionResourceType",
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
    return SecurityMonitoringRuleHygieneActionData.attributeTypeMap;
  }

  public constructor() {}
}
