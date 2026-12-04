/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRuleType } from "./SecurityIaCCustomRuleType";
import { SecurityIaCCustomRuleUpdateAttributes } from "./SecurityIaCCustomRuleUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The changes to the IaC custom rule.
 */
export class SecurityIaCCustomRuleUpdateData {
  /**
   * The attributes to change.
   * Omitted attributes keep their current values.
   */
  "attributes": SecurityIaCCustomRuleUpdateAttributes;
  /**
   * The ID of the rule. It must match the `rule_id` path parameter.
   */
  "id": string;
  /**
   * The type of the resource. The value is always `iac_custom_rules`.
   */
  "type": SecurityIaCCustomRuleType;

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
      type: "SecurityIaCCustomRuleUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityIaCCustomRuleType",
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
    return SecurityIaCCustomRuleUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
