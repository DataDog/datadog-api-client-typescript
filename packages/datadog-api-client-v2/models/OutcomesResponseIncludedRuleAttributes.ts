/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Details of a rule.
 */
export class OutcomesResponseIncludedRuleAttributes {
  /**
   * The scorecard name to which this rule belongs. Use `scorecard_name` instead.
   */
  "category"?: string;
  /**
   * Defines if the rule is a custom rule.
   */
  "custom"?: boolean;
  /**
   * Explanation of the rule.
   */
  "description"?: string;
  /**
   * If enabled, the rule is calculated as part of the score.
   */
  "enabled"?: boolean;
  /**
   * The maturity level of the rule, from 1 to 3, or 0 when not set.
   */
  "level"?: number;
  /**
   * Name of the rule.
   */
  "name"?: string;
  /**
   * Handle of the team that owns the rule.
   */
  "owner"?: string;
  /**
   * The legacy query that filters which entities this rule applies to.
   */
  "scopeQuery"?: string;
  /**
   * The scorecard name to which this rule must belong.
   */
  "scorecardName"?: string;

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
    category: {
      baseName: "category",
      type: "string",
    },
    custom: {
      baseName: "custom",
      type: "boolean",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    level: {
      baseName: "level",
      type: "number",
      format: "int32",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    owner: {
      baseName: "owner",
      type: "string",
    },
    scopeQuery: {
      baseName: "scope_query",
      type: "string",
    },
    scorecardName: {
      baseName: "scorecard_name",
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
    return OutcomesResponseIncludedRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
