/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRuleValidationError } from "./SecurityIaCCustomRuleValidationError";
import { SecurityIaCCustomRuleValidationFinding } from "./SecurityIaCCustomRuleValidationFinding";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The outcome of the validation.
 */
export class SecurityIaCCustomRuleValidationResultAttributes {
  /**
   * The compilation and runtime errors, ordered by position. Empty when the rule is valid.
   */
  "errors": Array<SecurityIaCCustomRuleValidationError>;
  /**
   * The resources of `sample_file` that the rule detects. Empty when the request has no `sample_file`, or when the rule matches nothing.
   */
  "findings": Array<SecurityIaCCustomRuleValidationFinding>;
  /**
   * `true` when the rule compiles, and runs on `sample_file` without errors when the request has one.
   * `false` when `errors` isn't empty.
   */
  "isValid": boolean;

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
    errors: {
      baseName: "errors",
      type: "Array<SecurityIaCCustomRuleValidationError>",
      required: true,
    },
    findings: {
      baseName: "findings",
      type: "Array<SecurityIaCCustomRuleValidationFinding>",
      required: true,
    },
    isValid: {
      baseName: "is_valid",
      type: "boolean",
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
    return SecurityIaCCustomRuleValidationResultAttributes.attributeTypeMap;
  }

  public constructor() {}
}
