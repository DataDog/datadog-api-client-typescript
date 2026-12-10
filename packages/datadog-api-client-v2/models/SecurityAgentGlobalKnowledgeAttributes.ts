/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of the organization's global knowledge.
 */
export class SecurityAgentGlobalKnowledgeAttributes {
  /**
   * UUID of the user who saved this version. `null` when the organization never saved it.
   */
  "authorUuid": string | null;
  /**
   * The document, in Markdown. Empty when the organization never saved it or cleared it.
   */
  "content": string;
  /**
   * When this version was saved. Same as `modified_at`. `null` when the organization never saved it.
   */
  "createdAt": Date | null;
  /**
   * ID of the document. `null` when the organization never saved it.
   */
  "knowledgeId": string | null;
  /**
   * The maximum length of `content`, in bytes.
   */
  "maxContentsLength": Int64;
  /**
   * When this version was saved. `null` when the organization never saved it.
   */
  "modifiedAt": Date | null;
  /**
   * The organization ID.
   */
  "orgId": Int64;
  /**
   * Version of the document, incremented by each change. `0` when the organization never saved it.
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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    knowledgeId: {
      baseName: "knowledge_id",
      type: "string",
      required: true,
    },
    maxContentsLength: {
      baseName: "max_contents_length",
      type: "number",
      required: true,
      format: "int64",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    orgId: {
      baseName: "org_id",
      type: "number",
      required: true,
      format: "int64",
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
