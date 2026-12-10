/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHygieneActionBatchRequestAttributes } from "./SecurityMonitoringRuleHygieneActionBatchRequestAttributes";
import { SecurityMonitoringRuleHygieneActionBatchRequestType } from "./SecurityMonitoringRuleHygieneActionBatchRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data of the hygiene actions to record.
 */
export class SecurityMonitoringRuleHygieneActionBatchRequestData {
  /**
   * Attributes of the hygiene actions to record.
   */
  "attributes": SecurityMonitoringRuleHygieneActionBatchRequestAttributes;
  /**
   * The batch hygiene action request resource type. The value is always `batch_rule_hygiene_action_request`.
   */
  "type": SecurityMonitoringRuleHygieneActionBatchRequestType;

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
      type: "SecurityMonitoringRuleHygieneActionBatchRequestAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityMonitoringRuleHygieneActionBatchRequestType",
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
    return SecurityMonitoringRuleHygieneActionBatchRequestData.attributeTypeMap;
  }

  public constructor() {}
}
