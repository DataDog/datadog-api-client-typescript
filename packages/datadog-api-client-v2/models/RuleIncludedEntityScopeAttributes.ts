/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a legacy rule scope.
 */
export class RuleIncludedEntityScopeAttributes {
  /**
   * The scope query the rule uses.
   */
  "active"?: string;
  /**
   * The scope query set on the rule.
   */
  "custom"?: string;
  /**
   * The scope query that a built-in rule always applies.
   */
  "required"?: string;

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
    active: {
      baseName: "active",
      type: "string",
    },
    custom: {
      baseName: "custom",
      type: "string",
    },
    required: {
      baseName: "required",
      type: "string",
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
    return RuleIncludedEntityScopeAttributes.attributeTypeMap;
  }

  public constructor() {}
}
