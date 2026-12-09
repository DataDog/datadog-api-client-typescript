/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeCreateStatus } from "./SecurityAgentSituationalKnowledgeCreateStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating a situational knowledge entry.
 */
export class SecurityAgentSituationalKnowledgeCreateAttributes {
  /**
   * Optional data source scope for the entry (maximum 100 bytes).
   */
  "applicableDatasource"?: string;
  /**
   * Situational knowledge statement (maximum 1,000 bytes).
   */
  "content": string;
  /**
   * Optional `RFC3339` UTC expiration timestamp in the future, or `null` if the entry never expires.
   */
  "expiresAt"?: Date;
  /**
   * Initial status of a new situational knowledge entry, `enabled` (active during investigations) or `disabled` (paused).
   */
  "status"?: SecurityAgentSituationalKnowledgeCreateStatus;
  /**
   * Optional list of up to 20 tags (each up to 60 bytes).
   */
  "tags"?: Array<string>;
  /**
   * Optional short title for the entry (maximum 200 bytes).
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
      required: true,
    },
    expiresAt: {
      baseName: "expires_at",
      type: "Date",
      format: "date-time",
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSituationalKnowledgeCreateStatus",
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
    return SecurityAgentSituationalKnowledgeCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
