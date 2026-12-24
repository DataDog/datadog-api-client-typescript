/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HttpFile } from "../../datadog-api-client-v2/models/HttpFile";

import { HttpFile } from "../../datadog-api-client-common/http/http";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The multipart form used to import valid values into an incident user-defined field from a CSV file. At least one of `column_name` and `column_idx` is required. If neither is provided, the request returns HTTP 400 Bad Request.
 */
export class IncidentUserDefinedFieldValuesImportFormData {
  /**
   * The zero-based index of the column to read values from. Takes precedence over `column_name`.
   */
  "columnIdx"?: Int64;
  /**
   * The header of the column to read values from. Matching is case-insensitive and ignores surrounding whitespace.
   */
  "columnName"?: string;
  /**
   * A CSV file with a header row. Each distinct, non-empty value in the selected column becomes a valid value of the field.
   */
  "file": HttpFile;
  /**
   * Whether to replace the field's existing valid values with the imported ones. When `false`, imported values are appended to the existing ones.
   */
  "replaceValues"?: boolean;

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
    columnIdx: {
      baseName: "column_idx",
      type: "number",
      format: "int64",
    },
    columnName: {
      baseName: "column_name",
      type: "string",
    },
    file: {
      baseName: "file",
      type: "HttpFile",
      required: true,
      format: "binary",
    },
    replaceValues: {
      baseName: "replace_values",
      type: "boolean",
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
    return IncidentUserDefinedFieldValuesImportFormData.attributeTypeMap;
  }

  public constructor() {}
}
