/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A single model name condition. Set exactly one of `equals`, `starts_with`, `ends_with`,
 * or `contains` to a non-empty string.
 */
export class LLMObsCustomPricingModelMatchClause {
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
    return LLMObsCustomPricingModelMatchClause.attributeTypeMap;
  }

  public constructor() {}
}
