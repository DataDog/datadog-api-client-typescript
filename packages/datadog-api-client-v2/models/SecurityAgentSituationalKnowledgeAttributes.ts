/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentKnowledgeProvenance } from "./SecurityAgentKnowledgeProvenance";
import { SecurityAgentSituationalKnowledgeStatus } from "./SecurityAgentSituationalKnowledgeStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a situational knowledge entry.
 */
export class SecurityAgentSituationalKnowledgeAttributes {
  /**
   * Optional data source scope for the entry (maximum 100 bytes).
   */
  "applicableDatasource"?: string;
  /**
   * Situational knowledge statement (maximum 1,000 bytes).
   */
  "content": string;
  /**
   * Timestamp when the entry was created.
   */
  "createdAt": Date;
  /**
   * Optional `RFC3339` UTC expiration timestamp, or `null` if the entry never expires.
   */
  "expiresAt"?: Date;
  /**
   * Read-only provenance information for a learned situational knowledge entry, or `null` for manually authored entries.
   */
  "provenance"?: SecurityAgentKnowledgeProvenance;
  /**
   * Lifecycle status of a situational knowledge entry: `enabled` (active during investigations),
   * `disabled` (paused), or `pending_approval` (AI-suggested memory awaiting analyst review).
   */
  "status": SecurityAgentSituationalKnowledgeStatus;
  /**
   * Optional list of up to 20 tags (each up to 60 bytes).
   */
  "tags"?: Array<string>;
  /**
   * Optional short title for the entry (maximum 200 bytes).
   */
  "title"?: string;
  /**
   * Timestamp when the entry was last updated.
   */
  "updatedAt": Date;
  /**
   * UUID of the author of the latest version.
   */
  "updatedBy": string;
  /**
   * Current monotonically increasing version number.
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
    expiresAt: {
      baseName: "expires_at",
      type: "Date",
      format: "date-time",
    },
    provenance: {
      baseName: "provenance",
      type: "SecurityAgentKnowledgeProvenance",
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSituationalKnowledgeStatus",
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
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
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
