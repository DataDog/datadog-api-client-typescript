/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeStatus } from "./SecurityAgentSituationalKnowledgeStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a single situational knowledge version.
 */
export class SecurityAgentSituationalKnowledgeVersionAttributes {
  /**
   * Statement content at this version.
   */
  "content": string;
  /**
   * Timestamp when this version was created.
   */
  "createdAt": Date;
  /**
   * UUID of the author who created this version.
   */
  "createdBy": string;
  /**
   * Lifecycle status of a situational knowledge entry: `enabled` (active during investigations),
   * `disabled` (paused), or `pending_approval` (AI-suggested memory awaiting analyst review).
   */
  "status": SecurityAgentSituationalKnowledgeStatus;
  /**
   * Tags at this version.
   */
  "tags"?: Array<string>;
  /**
   * Short title at this version.
   */
  "title"?: string;
  /**
   * Version number.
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
    createdBy: {
      baseName: "created_by",
      type: "string",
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
    },
    title: {
      baseName: "title",
      type: "string",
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
    return SecurityAgentSituationalKnowledgeVersionAttributes.attributeTypeMap;
  }

  public constructor() {}
}
