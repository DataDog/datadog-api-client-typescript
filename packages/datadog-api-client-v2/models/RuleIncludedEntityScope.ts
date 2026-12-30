/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleIncludedEntityScopeAttributes } from "./RuleIncludedEntityScopeAttributes";
import { RuleIncludedEntityScopeType } from "./RuleIncludedEntityScopeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The legacy scope of a rule, returned with `include=scope`. Use `include=policy_scope` instead.
 */
export class RuleIncludedEntityScope {
  /**
   * Attributes of a legacy rule scope.
   */
  "attributes"?: RuleIncludedEntityScopeAttributes;
  /**
   * The ID of the scope.
   */
  "id": string;
  /**
   * The JSON:API type for a legacy rule scope.
   */
  "type": RuleIncludedEntityScopeType;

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
      type: "RuleIncludedEntityScopeAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RuleIncludedEntityScopeType",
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
    return RuleIncludedEntityScope.attributeTypeMap;
  }

  public constructor() {}
}
