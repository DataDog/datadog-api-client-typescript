/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHealthBatchGetRequestAttributes } from "./SecurityMonitoringRuleHealthBatchGetRequestAttributes";
import { SecurityMonitoringRuleHealthBatchGetRequestType } from "./SecurityMonitoringRuleHealthBatchGetRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data of the batch rule health request.
 */
export class SecurityMonitoringRuleHealthBatchGetRequestData {
  /**
   * Attributes of the batch rule health request.
   */
  "attributes": SecurityMonitoringRuleHealthBatchGetRequestAttributes;
  /**
   * The batch rule health request resource type. The value is always `batch_get_rule_health_request`.
   */
  "type": SecurityMonitoringRuleHealthBatchGetRequestType;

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
      type: "SecurityMonitoringRuleHealthBatchGetRequestAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityMonitoringRuleHealthBatchGetRequestType",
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
    return SecurityMonitoringRuleHealthBatchGetRequestData.attributeTypeMap;
  }

  public constructor() {}
}
