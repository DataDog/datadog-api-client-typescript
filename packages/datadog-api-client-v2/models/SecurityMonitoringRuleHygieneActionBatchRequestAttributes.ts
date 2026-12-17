/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHygieneActionBatchItem } from "./SecurityMonitoringRuleHygieneActionBatchItem";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of the hygiene actions to record.
 */
export class SecurityMonitoringRuleHygieneActionBatchRequestAttributes {
  /**
   * The hygiene actions to record, at most one per rule.
   */
  "actions": Array<SecurityMonitoringRuleHygieneActionBatchItem>;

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
    actions: {
      baseName: "actions",
      type: "Array<SecurityMonitoringRuleHygieneActionBatchItem>",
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
    return SecurityMonitoringRuleHygieneActionBatchRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
