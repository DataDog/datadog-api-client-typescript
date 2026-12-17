/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityDataScannerConditionOptions } from "./ApplicationSecurityDataScannerConditionOptions";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The parameters of an API data scanner condition. `regex` is required by the `match_regex`
 * and `match_regex_with_checksum` operators, and `list` by the `phrase_match` and `exact_match` operators.
 */
export class ApplicationSecurityDataScannerConditionParameters {
  /**
   * The strings used by the `phrase_match` and `exact_match` operators.
   */
  "list"?: Array<string>;
  /**
   * Options of an API data scanner condition.
   */
  "options"?: ApplicationSecurityDataScannerConditionOptions;
  /**
   * The regular expression used by the `match_regex` and `match_regex_with_checksum` operators.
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
    list: {
      baseName: "list",
      type: "Array<string>",
    },
    options: {
      baseName: "options",
      type: "ApplicationSecurityDataScannerConditionOptions",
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
    return ApplicationSecurityDataScannerConditionParameters.attributeTypeMap;
  }

  public constructor() {}
}
