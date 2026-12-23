/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingModelMatchClause } from "./LLMObsCustomPricingModelMatchClause";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Additional model names that a `custom_model` rule applies to. Set exactly one key:
 * `equals`, `starts_with`, `ends_with`, or `contains` with a non-empty string, or `or`
 * with a flat list of those conditions. Regular expressions, `and`, and nested `or`
 * are not supported. The compact JSON must be at most 1 KiB.
 * Only allowed on `custom_model` rules.
 */
export class LLMObsCustomPricingModelMatch {
  /**
   * Matches model names that contain this string.
   */
  "contains"?: string;
  /**
   * Matches model names that end with this string.
   */
  "endsWith"?: string;
  /**
   * Matches model names equal to this string.
   */
  "equals"?: string;
  /**
   * A list of model name conditions, any one of which matches.
   */
  "or"?: Array<LLMObsCustomPricingModelMatchClause>;
  /**
   * Matches model names that start with this string.
   */
  "startsWith"?: string;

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
    contains: {
      baseName: "contains",
      type: "string",
    },
    endsWith: {
      baseName: "ends_with",
      type: "string",
    },
    equals: {
      baseName: "equals",
      type: "string",
    },
    or: {
      baseName: "or",
      type: "Array<LLMObsCustomPricingModelMatchClause>",
    },
    startsWith: {
      baseName: "starts_with",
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
    return LLMObsCustomPricingModelMatch.attributeTypeMap;
  }

  public constructor() {}
}
