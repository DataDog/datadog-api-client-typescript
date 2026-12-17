/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityDataScannerConditionOperator } from "./ApplicationSecurityDataScannerConditionOperator";
import { ApplicationSecurityDataScannerConditionParameters } from "./ApplicationSecurityDataScannerConditionParameters";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A condition matched by an API data scanner.
 */
export class ApplicationSecurityDataScannerCondition {
  /**
   * The operator used to match the parameter name (`key`) or value (`value`) of an API request or response.
   * - `match_regex`: matches when the regular expression in `parameters.regex` matches.
   * - `match_regex_with_checksum`: matches when the regular expression in `parameters.regex` matches
   *   and the match also passes a checksum validation.
   * - `phrase_match`: matches when one of the phrases in `parameters.list` is found.
   * - `exact_match`: matches when the scanned string is exactly one of the strings in `parameters.list`.
   */
  "operator": ApplicationSecurityDataScannerConditionOperator;
  /**
   * The parameters of an API data scanner condition. `regex` is required by the `match_regex`
   * and `match_regex_with_checksum` operators, and `list` by the `phrase_match` and `exact_match` operators.
   */
  "parameters": ApplicationSecurityDataScannerConditionParameters;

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
    operator: {
      baseName: "operator",
      type: "ApplicationSecurityDataScannerConditionOperator",
      required: true,
    },
    parameters: {
      baseName: "parameters",
      type: "ApplicationSecurityDataScannerConditionParameters",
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
    return ApplicationSecurityDataScannerCondition.attributeTypeMap;
  }

  public constructor() {}
}
