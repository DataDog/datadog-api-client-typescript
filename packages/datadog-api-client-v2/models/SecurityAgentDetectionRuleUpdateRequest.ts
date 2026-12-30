/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentDetectionRuleUpdateData } from "./SecurityAgentDetectionRuleUpdateData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request to turn Bits Security Analyst on or off for a detection rule.
 */
export class SecurityAgentDetectionRuleUpdateRequest {
  /**
   * The new setting of a detection rule.
   */
  "data": SecurityAgentDetectionRuleUpdateData;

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
      type: "SecurityAgentDetectionRuleUpdateData",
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
    return SecurityAgentDetectionRuleUpdateRequest.attributeTypeMap;
  }

  public constructor() {}
}
