/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeSource } from "./SecurityAgentSituationalKnowledgeSource";
import { SecurityAgentSituationalKnowledgeStatus } from "./SecurityAgentSituationalKnowledgeStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A situational knowledge entry.
 */
export class SecurityAgentSituationalKnowledgeEntry {
  /**
   * The data source the entry applies to. `null` when it applies to every data source.
   */
  "applicableDatasource": string | null;
  /**
   * The UUID of the user who saved this version.
   */
  "authorUuid": string;
  /**
   * The note Bits Security Analyst reads.
   */
  "content": string;
  /**
   * When this version was saved. Same as `modified_at`.
   */
  "createdAt": Date;
  /**
   * When the entry expires. `null` when it never expires.
   */
  "expirationTime": Date | null;
  /**
   * The ID of the entry.
   */
  "knowledgeId": string;
  /**
   * An identifier of where the entry came from. `null` when not set.
   */
  "knowledgeSourceId": string | null;
  /**
   * When this version was saved.
   */
  "modifiedAt": Date;
  /**
   * Read-only. Where an entry Bits Security Analyst learned came from. `null` for entries saved by users and when
   * the source cannot be resolved.
   */
  "source": SecurityAgentSituationalKnowledgeSource | null;
  /**
   * The status of an entry. Bits Security Analyst reads `enabled` entries only. `pending_approval` marks an entry
   * Bits Security Analyst suggested, which waits for review. `deleted` is only returned by the delete endpoint.
   */
  "status": SecurityAgentSituationalKnowledgeStatus;
  /**
   * The tags of the entry. Empty when the entry has none.
   */
  "tags": Array<string>;
  /**
   * The title of the entry. `null` when the entry has none.
   */
  "title": string | null;
  /**
   * The version of the entry, incremented by each change.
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
    applicableDatasource: {
      baseName: "applicable_datasource",
      type: "string",
      required: true,
    },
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
    expirationTime: {
      baseName: "expiration_time",
      type: "Date",
      required: true,
      format: "date-time",
    },
    knowledgeId: {
      baseName: "knowledge_id",
      type: "string",
      required: true,
    },
    knowledgeSourceId: {
      baseName: "knowledge_source_id",
      type: "string",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    source: {
      baseName: "source",
      type: "SecurityAgentSituationalKnowledgeSource",
      required: true,
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSituationalKnowledgeStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    title: {
      baseName: "title",
      type: "string",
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
    return SecurityAgentSituationalKnowledgeEntry.attributeTypeMap;
  }

  public constructor() {}
}
