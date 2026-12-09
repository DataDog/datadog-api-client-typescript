/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGuidanceStatus } from "./SecurityAgentGuidanceStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes for partially updating a guidance entry.
 */
export class SecurityAgentGuidanceUpdateAttributes {
  /**
   * Updated guidance instructions or playbook content (maximum 30,000 Unicode characters).
   */
  "content"?: string;
  /**
   * Optional version number for optimistic locking. Returns `409 Conflict` if the entry changed.
   */
  "expectedVersion"?: Int64;
  /**
   * Updated unique name of the guidance entry (maximum 200 bytes).
   */
  "name"?: string;
  /**
   * Status of a guidance entry (`enabled` or `disabled`).
   */
  "status"?: SecurityAgentGuidanceStatus;
  /**
   * Updated signal-tag scopes (`key:value` or `key:*`, up to 20 tags, 60 bytes each), stored in lowercase.
   */
  "tags"?: Array<string>;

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
    },
    expectedVersion: {
      baseName: "expected_version",
      type: "number",
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "SecurityAgentGuidanceStatus",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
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
    return SecurityAgentGuidanceUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
