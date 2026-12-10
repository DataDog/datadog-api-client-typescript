/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeEntryStatus } from "./SecurityAgentProceduralKnowledgeEntryStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A procedure.
 */
export class SecurityAgentProceduralKnowledgeEntry {
  /**
   * The UUID of the user who saved this version.
   */
  "authorUuid": string;
  /**
   * The steps Bits Security Analyst follows.
   */
  "content": string;
  /**
   * When this version was saved. Same as `modified_at`.
   */
  "createdAt": Date;
  /**
   * The ID of the procedure.
   */
  "knowledgeId": string;
  /**
   * When this version was saved.
   */
  "modifiedAt": Date;
  /**
   * The name of the procedure, unique in the organization.
   */
  "name": string;
  /**
   * The status of a saved procedure. Bits Security Analyst follows `enabled` procedures only.
   */
  "status": SecurityAgentProceduralKnowledgeEntryStatus;
  /**
   * The signal tags the procedure applies to, as `key:value` or `key:*`. Empty when the procedure applies to
   * every investigation.
   */
  "tags": Array<string>;
  /**
   * The version of the procedure, incremented by each change.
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
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "SecurityAgentProceduralKnowledgeEntryStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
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
    return SecurityAgentProceduralKnowledgeEntry.attributeTypeMap;
  }

  public constructor() {}
}
