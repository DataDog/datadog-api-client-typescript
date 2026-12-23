/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentDetectionRuleType } from "./SecurityAgentDetectionRuleType";
import { SecurityAgentDetectionRuleUpdateAttributes } from "./SecurityAgentDetectionRuleUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The new setting of a detection rule.
 */
export class SecurityAgentDetectionRuleUpdateData {
  /**
   * The new setting of a detection rule.
   */
  "attributes": SecurityAgentDetectionRuleUpdateAttributes;
  /**
   * The ID of the detection rule. It must match the ID in the path, or the request returns `422`.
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
      type: "SecurityAgentDetectionRuleUpdateAttributes",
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
    return SecurityAgentDetectionRuleUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
