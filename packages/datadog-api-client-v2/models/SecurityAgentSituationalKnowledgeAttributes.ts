/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeStatus } from "./SecurityAgentSituationalKnowledgeStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a situational knowledge entry (a context entry, shown as Situational Context in Datadog).
 */
export class SecurityAgentSituationalKnowledgeAttributes {
  /**
   * The data source the entry is about. `null` when none is set.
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
   * When the entry expires. `null` when it never expires.
   */
  "expirationTime": Date | null;
  /**
   * When this version was saved.
   */
  "modifiedAt": Date;
  /**
   * The status of an entry. Bits Security Analyst reads `enabled` entries only. These operations only ever
   * return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
   * `expiration_time` keeps its status, and Bits Security Analyst no longer reads it.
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
    expirationTime: {
      baseName: "expiration_time",
      type: "Date",
      required: true,
      format: "date-time",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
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
    return SecurityAgentSituationalKnowledgeAttributes.attributeTypeMap;
  }

  public constructor() {}
}
