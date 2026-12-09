/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGuidanceStatus } from "./SecurityAgentGuidanceStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a Bits Security Analyst guidance entry.
 */
export class SecurityAgentGuidanceAttributes {
  /**
   * Guidance instructions or playbook content (maximum 30,000 Unicode characters).
   */
  "content": string;
  /**
   * Timestamp when the guidance entry was created.
   */
  "createdAt": Date;
  /**
   * Unique name of the guidance entry (maximum 200 bytes).
   */
  "name": string;
  /**
   * Status of a guidance entry (`enabled` or `disabled`).
   */
  "status": SecurityAgentGuidanceStatus;
  /**
   * Signal-tag scopes (`key:value` or `key:*`, up to 20 tags, 60 bytes each). Empty for unscoped guidance.
   */
  "tags"?: Array<string>;
  /**
   * Timestamp when the guidance entry was last updated.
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
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "SecurityAgentGuidanceStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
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
    return SecurityAgentGuidanceAttributes.attributeTypeMap;
  }

  public constructor() {}
}
