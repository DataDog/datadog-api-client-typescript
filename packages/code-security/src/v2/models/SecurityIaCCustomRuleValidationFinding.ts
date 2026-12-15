import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * A resource of the sample file that the rule detects.
 */
export class SecurityIaCCustomRuleValidationFinding {
  /**
   * The last line of the finding in `sample_file`, starting at `1`.
   */
  "endLine": number;
  /**
   * The name of the detected resource, as the rule reports it.
   */
  "resourceName": string;
  /**
   * The type of the detected resource, as the rule reports it.
   */
  "resourceType": string;
  /**
   * The search key that the rule reports, which locates the detected value in `sample_file`.
   */
  "searchKey": string;
  /**
   * The first line of the finding in `sample_file`, starting at `1`.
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
    endLine: {
      baseName: "end_line",
      type: "number",
      required: true,
      format: "int64",
    },
    resourceName: {
      baseName: "resource_name",
      type: "string",
      required: true,
    },
    resourceType: {
      baseName: "resource_type",
      type: "string",
      required: true,
    },
    searchKey: {
      baseName: "search_key",
      type: "string",
      required: true,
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
    return SecurityIaCCustomRuleValidationFinding.attributeTypeMap;
  }

  public constructor() {}
}
