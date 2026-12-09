/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeStatus } from "./SecurityAgentSituationalKnowledgeStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes for partially updating a situational knowledge entry.
 */
export class SecurityAgentSituationalKnowledgeUpdateAttributes {
  /**
   * Updated data source scope (maximum 100 bytes). Omit to leave it unchanged, or pass `null` to clear it.
   */
  "applicableDatasource"?: string;
  /**
   * Updated situational knowledge statement (maximum 1,000 bytes).
   */
  "content"?: string;
  /**
   * Version number for optimistic locking. Returns `409 Conflict` if the entry changed.
   * Required when approving a `pending_approval` entry; an approval without it returns `400 Bad Request`.
   */
  "expectedVersion"?: Int64;
  /**
   * Updated `RFC3339` UTC expiration timestamp. Omit to leave it unchanged, or pass `null` to clear it so the entry never expires.
   */
  "expiresAt"?: Date;
  /**
   * Lifecycle status of a situational knowledge entry: `enabled` (active during investigations),
   * `disabled` (paused), or `pending_approval` (AI-suggested memory awaiting analyst review).
   */
  "status"?: SecurityAgentSituationalKnowledgeStatus;
  /**
   * Updated list of up to 20 tags (each up to 60 bytes).
   */
  "tags"?: Array<string>;
  /**
   * Updated short title (maximum 200 bytes). Omit to leave it unchanged.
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
    content: {
      baseName: "content",
      type: "string",
    },
    expectedVersion: {
      baseName: "expected_version",
      type: "number",
      format: "int64",
    },
    expiresAt: {
      baseName: "expires_at",
      type: "Date",
      format: "date-time",
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSituationalKnowledgeStatus",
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
    return SecurityAgentSituationalKnowledgeUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
