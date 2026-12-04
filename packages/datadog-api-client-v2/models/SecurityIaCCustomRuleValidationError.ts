/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * An error that the Rego compiler or the scanner reports.
 */
export class SecurityIaCCustomRuleValidationError {
  /**
   * The error code, for example `rego_parse_error`, `rego_runtime_error`, or `scanner_timeout` when the scanner doesn't finish within 30 seconds.
   */
  "code": string;
  /**
   * The column where the error ends, starting at `1`. `0` when the position is unknown.
   */
  "endColumn": Int64;
  /**
   * The line where the error ends, starting at `1`. `0` when the position is unknown.
   */
  "endLine": Int64;
  /**
   * The error message.
   */
  "message": string;
  /**
   * The column where the error starts, starting at `1`. `0` when the position is unknown.
   */
  "startColumn": Int64;
  /**
   * The line where the error starts, starting at `1`. `0` when the position is unknown.
   */
  "startLine": Int64;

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
    code: {
      baseName: "code",
      type: "string",
      required: true,
    },
    endColumn: {
      baseName: "end_column",
      type: "number",
      required: true,
      format: "int64",
    },
    endLine: {
      baseName: "end_line",
      type: "number",
      required: true,
      format: "int64",
    },
    message: {
      baseName: "message",
      type: "string",
      required: true,
    },
    startColumn: {
      baseName: "start_column",
      type: "number",
      required: true,
      format: "int64",
    },
    startLine: {
      baseName: "start_line",
      type: "number",
      required: true,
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
    return SecurityIaCCustomRuleValidationError.attributeTypeMap;
  }

  public constructor() {}
}
