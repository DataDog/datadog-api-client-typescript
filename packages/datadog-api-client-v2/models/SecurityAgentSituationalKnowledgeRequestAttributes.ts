/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeNonDeletedStatus } from "./SecurityAgentSituationalKnowledgeNonDeletedStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The fields of a situational knowledge entry to save.
 */
export class SecurityAgentSituationalKnowledgeRequestAttributes {
  /**
   * The data source the entry applies to, at most 100 bytes. Omit it for every data source.
   */
  "applicableDatasource"?: string;
  /**
   * Approve a `pending_approval` entry. Requires `status` `enabled` and `expected_version`.
   */
  "approve"?: boolean;
  /**
   * The note Bits Security Analyst reads, at most 1000 bytes. Must not be empty.
   */
  "content": string;
  /**
   * The version of the entry the caller reviewed. When set, the request fails with `409` if the entry changed
   * since. Required to edit or approve a `pending_approval` entry.
   */
  "expectedVersion"?: Int64;
  /**
   * When the entry expires, in UTC. A new entry's expiration must be in the future. Omit it for an entry that
   * never expires.
   */
  "expirationTime"?: Date;
  /**
   * An identifier of where the entry came from, at most 100 bytes.
   */
  "knowledgeSourceId"?: string;
  /**
   * A status other than `deleted`. To save: a new entry must be `enabled` or `disabled`, and `pending_approval`
   * is only accepted when updating an entry that is already pending.
   */
  "status": SecurityAgentSituationalKnowledgeNonDeletedStatus;
  /**
   * The tags of the entry, at most 20 of at most 60 bytes each.
   */
  "tags"?: Array<string>;
  /**
   * The title of the entry, at most 200 bytes. A blank title is saved as none.
   */
  "title"?: string;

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
    },
    approve: {
      baseName: "approve",
      type: "boolean",
    },
    content: {
      baseName: "content",
      type: "string",
      required: true,
    },
    expectedVersion: {
      baseName: "expected_version",
      type: "number",
      format: "int64",
    },
    expirationTime: {
      baseName: "expiration_time",
      type: "Date",
      format: "date-time",
    },
    knowledgeSourceId: {
      baseName: "knowledge_source_id",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSituationalKnowledgeNonDeletedStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    title: {
      baseName: "title",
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
    return SecurityAgentSituationalKnowledgeRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
