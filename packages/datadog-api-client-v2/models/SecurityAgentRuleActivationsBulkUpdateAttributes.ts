/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentRuleActivationBulkItem } from "./SecurityAgentRuleActivationBulkItem";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for bulk updating detection rule activations.
 */
export class SecurityAgentRuleActivationsBulkUpdateAttributes {
  /**
   * List of detection rules and their desired activation states.
   */
  "rules": Array<SecurityAgentRuleActivationBulkItem>;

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
    rules: {
      baseName: "rules",
      type: "Array<SecurityAgentRuleActivationBulkItem>",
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
    return SecurityAgentRuleActivationsBulkUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
