/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Options of an API data scanner condition.
 */
export class ApplicationSecurityDataScannerConditionOptions {
  /**
   * Whether the match is case sensitive.
   */
  "caseSensitive"?: boolean;
  /**
   * The minimum length of the scanned string.
   */
  "minLength"?: Int64;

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
    caseSensitive: {
      baseName: "case_sensitive",
      type: "boolean",
    },
    minLength: {
      baseName: "min_length",
      type: "number",
      format: "int64",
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
    return ApplicationSecurityDataScannerConditionOptions.attributeTypeMap;
  }

  public constructor() {}
}
