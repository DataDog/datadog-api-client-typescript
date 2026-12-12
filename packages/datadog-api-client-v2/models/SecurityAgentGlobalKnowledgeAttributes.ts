/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of the global knowledge, shown as General Org Context in Datadog.
 */
export class SecurityAgentGlobalKnowledgeAttributes {
  /**
   * The UUID of the user who saved this version. `null` when the organization never saved one.
   */
  "authorUuid": string | null;
  /**
   * The document Bits Security Analyst reads. Empty when the organization never saved one.
   */
  "content": string;
  /**
   * When this version was saved. `null` when the organization never saved one.
   */
  "modifiedAt": Date | null;
  /**
   * The version of the document, incremented by each change. Saving the current content again does not change
   * it. `0` when the organization never saved one.
   */
  "version": Int64;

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
    authorUuid: {
      baseName: "author_uuid",
      type: "string",
      required: true,
    },
    content: {
      baseName: "content",
      type: "string",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    version: {
      baseName: "version",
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
    return SecurityAgentGlobalKnowledgeAttributes.attributeTypeMap;
  }

  public constructor() {}
}
