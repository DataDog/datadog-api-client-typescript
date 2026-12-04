/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityWafCustomRuleConditionOptions } from "./ApplicationSecurityWafCustomRuleConditionOptions";
import { ApplicationSecurityWafExclusionFilterInput } from "./ApplicationSecurityWafExclusionFilterInput";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The parameters of an exclusion filter condition.
 */
export class ApplicationSecurityWafExclusionFilterConditionParameters {
  /**
   * The request inputs on which the condition is evaluated.
   */
  "inputs": Array<ApplicationSecurityWafExclusionFilterInput>;
  /**
   * The values used by list operators such as `phrase_match`, `exact_match`, and `ip_match`.
   */
  "list"?: Array<string>;
  /**
   * Options for the operator of this condition.
   */
  "options"?: ApplicationSecurityWafCustomRuleConditionOptions;
  /**
   * The regular expression used by the `match_regex` and `!match_regex` operators.
   */
  "regex"?: string;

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
    inputs: {
      baseName: "inputs",
      type: "Array<ApplicationSecurityWafExclusionFilterInput>",
      required: true,
    },
    list: {
      baseName: "list",
      type: "Array<string>",
    },
    options: {
      baseName: "options",
      type: "ApplicationSecurityWafCustomRuleConditionOptions",
    },
    regex: {
      baseName: "regex",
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
    return ApplicationSecurityWafExclusionFilterConditionParameters.attributeTypeMap;
  }

  public constructor() {}
}
