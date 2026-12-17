/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Who added and last modified the API data scanner, and when. Read-only.
 */
export class ApplicationSecurityDataScannerMetadata {
  /**
   * When the scanner was added, in milliseconds since the Unix epoch (UTC).
   */
  "addedAt"?: Int64;
  /**
   * The handle of the user who added the scanner.
   */
  "addedBy"?: string;
  /**
   * The name of the user who added the scanner.
   */
  "addedByName"?: string;
  /**
   * When the scanner was last modified, in milliseconds since the Unix epoch (UTC).
   */
  "modifiedAt"?: Int64;
  /**
   * The handle of the user who last modified the scanner.
   */
  "modifiedBy"?: string;
  /**
   * The name of the user who last modified the scanner.
   */
  "modifiedByName"?: string;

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
    addedAt: {
      baseName: "added_at",
      type: "number",
      format: "int64",
    },
    addedBy: {
      baseName: "added_by",
      type: "string",
    },
    addedByName: {
      baseName: "added_by_name",
      type: "string",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "number",
      format: "int64",
    },
    modifiedBy: {
      baseName: "modified_by",
      type: "string",
    },
    modifiedByName: {
      baseName: "modified_by_name",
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
    return ApplicationSecurityDataScannerMetadata.attributeTypeMap;
  }

  public constructor() {}
}
