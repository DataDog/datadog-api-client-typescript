import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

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
  "endColumn": number;
  /**
   * The line where the error ends, starting at `1`. `0` when the position is unknown.
   */
  "endLine": number;
  /**
   * The error message.
   */
  "message": string;
  /**
   * The column where the error starts, starting at `1`. `0` when the position is unknown.
   */
  "startColumn": number;
  /**
   * The line where the error starts, starting at `1`. `0` when the position is unknown.
   */
  "startLine": number;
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
