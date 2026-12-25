/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CloudWorkloadSecurityAgentRuleActionSetValue } from "./CloudWorkloadSecurityAgentRuleActionSetValue";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The set action applied on the scope matching the rule
 */
export class CloudWorkloadSecurityAgentRuleActionSet {
  /**
   * Whether the value should be appended to the field.
   */
  "append"?: boolean;
  /**
   * The default value of the set action
   */
  "defaultValue"?: string;
  /**
   * The expression of the set action.
   */
  "expression"?: string;
  /**
   * The field of the set action
   */
  "field"?: string;
  /**
   * Whether the value should be inherited.
   */
  "inherited"?: boolean;
  /**
   * The name of the set action
   */
  "name"?: string;
  /**
   * Whether the value of the set action is private.
   */
  "_private"?: boolean;
  /**
   * The scope of the set action: `process`, `container`, or `cgroup`.
   */
  "scope"?: string;
  /**
   * The scope field of the set action.
   */
  "scopeField"?: string;
  /**
   * The size of the set action.
   */
  "size"?: Int64;
  /**
   * The time to live of the set action.
   */
  "ttl"?: Int64;
  /**
   * The value of the set action. An array of strings sets a list of values.
   */
  "value"?: CloudWorkloadSecurityAgentRuleActionSetValue;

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
    append: {
      baseName: "append",
      type: "boolean",
    },
    defaultValue: {
      baseName: "default_value",
      type: "string",
    },
    expression: {
      baseName: "expression",
      type: "string",
    },
    field: {
      baseName: "field",
      type: "string",
    },
    inherited: {
      baseName: "inherited",
      type: "boolean",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    _private: {
      baseName: "private",
      type: "boolean",
    },
    scope: {
      baseName: "scope",
      type: "string",
    },
    scopeField: {
      baseName: "scope_field",
      type: "string",
    },
    size: {
      baseName: "size",
      type: "number",
      format: "int64",
    },
    ttl: {
      baseName: "ttl",
      type: "number",
      format: "int64",
    },
    value: {
      baseName: "value",
      type: "CloudWorkloadSecurityAgentRuleActionSetValue",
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
    return CloudWorkloadSecurityAgentRuleActionSet.attributeTypeMap;
  }

  public constructor() {}
}
