/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentDetectionRuleAttributes } from "./SecurityAgentDetectionRuleAttributes";
import { SecurityAgentDetectionRuleType } from "./SecurityAgentDetectionRuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A detection rule's Bits Security Analyst setting.
 */
export class SecurityAgentDetectionRuleData {
  /**
   * A detection rule's Bits Security Analyst setting.
   */
  "attributes": SecurityAgentDetectionRuleAttributes;
  /**
   * The ID of the detection rule.
   */
  "id": string;
  /**
   * The type of the resource. Always `security_agent_detection_rule`.
   */
  "type": SecurityAgentDetectionRuleType;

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
      type: "SecurityAgentDetectionRuleAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentDetectionRuleType",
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
    return SecurityAgentDetectionRuleData.attributeTypeMap;
  }

  public constructor() {}
}
