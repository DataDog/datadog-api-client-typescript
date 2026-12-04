/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRuleCreateAttributes } from "./SecurityIaCCustomRuleCreateAttributes";
import { SecurityIaCCustomRuleType } from "./SecurityIaCCustomRuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The IaC custom rule to create.
 */
export class SecurityIaCCustomRuleCreateData {
  /**
   * The attributes of the IaC custom rule to create.
   */
  "attributes": SecurityIaCCustomRuleCreateAttributes;
  /**
   * The ID of the rule: `custom-` followed by lowercase letters, digits, and single hyphens,
   * at most 128 characters.
   * When you omit it, the API builds `custom-{platform}-{provider}-{name}` from the attributes.
   */
  "id"?: string;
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
      type: "SecurityIaCCustomRuleCreateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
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
    return SecurityIaCCustomRuleCreateData.attributeTypeMap;
  }

  public constructor() {}
}
