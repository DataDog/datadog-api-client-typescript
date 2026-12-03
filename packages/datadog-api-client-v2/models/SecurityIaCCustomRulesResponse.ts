/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRuleData } from "./SecurityIaCCustomRuleData";
import { SecurityIaCCustomRulesResponseMeta } from "./SecurityIaCCustomRulesResponseMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A page of IaC custom rules.
 */
export class SecurityIaCCustomRulesResponse {
  /**
   * A list of IaC custom rules.
   */
  "data": Array<SecurityIaCCustomRuleData>;
  /**
   * Information about the list of rules.
   */
  "meta": SecurityIaCCustomRulesResponseMeta;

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
      type: "Array<SecurityIaCCustomRuleData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityIaCCustomRulesResponseMeta",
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
    return SecurityIaCCustomRulesResponse.attributeTypeMap;
  }

  public constructor() {}
}
