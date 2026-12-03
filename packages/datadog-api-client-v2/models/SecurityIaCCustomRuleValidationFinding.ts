/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A resource of the sample file that the rule detects.
 */
export class SecurityIaCCustomRuleValidationFinding {
  /**
   * The last line of the finding in `sample_file`, starting at `1`.
   */
  "endLine": Int64;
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
