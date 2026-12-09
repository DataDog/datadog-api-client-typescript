/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentRuleActivationType } from "./SecurityAgentRuleActivationType";
import { SecurityAgentRuleActivationUpdateAttributes } from "./SecurityAgentRuleActivationUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request data object for setting a single detection rule activation.
 */
export class SecurityAgentRuleActivationUpdateData {
  /**
   * Attributes for setting a single detection rule activation.
   */
  "attributes": SecurityAgentRuleActivationUpdateAttributes;
  /**
   * Resource type for a Bits Security Analyst detection rule activation.
   */
  "type": SecurityAgentRuleActivationType;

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
      type: "SecurityAgentRuleActivationUpdateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentRuleActivationType",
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
    return SecurityAgentRuleActivationUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
