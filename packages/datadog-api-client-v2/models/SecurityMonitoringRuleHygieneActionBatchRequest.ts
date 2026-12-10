/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringRuleHygieneActionBatchRequestData } from "./SecurityMonitoringRuleHygieneActionBatchRequestData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request to record hygiene actions on a batch of rules.
 */
export class SecurityMonitoringRuleHygieneActionBatchRequest {
  /**
   * Data of the hygiene actions to record.
   */
  "data": SecurityMonitoringRuleHygieneActionBatchRequestData;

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
    data: {
      baseName: "data",
      type: "SecurityMonitoringRuleHygieneActionBatchRequestData",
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
    return SecurityMonitoringRuleHygieneActionBatchRequest.attributeTypeMap;
  }

  public constructor() {}
}
