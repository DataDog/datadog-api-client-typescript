/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGuidanceStatus } from "./SecurityAgentGuidanceStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating a guidance entry.
 */
export class SecurityAgentGuidanceCreateAttributes {
  /**
   * Guidance instructions or playbook content (maximum 30,000 Unicode characters).
   */
  "content": string;
  /**
   * Unique name of the guidance entry (maximum 200 bytes).
   */
  "name": string;
  /**
   * Status of a guidance entry (`enabled` or `disabled`).
   */
  "status"?: SecurityAgentGuidanceStatus;
  /**
   * Optional signal-tag scopes (`key:value` or `key:*`, up to 20 tags, 60 bytes each), stored in lowercase. Omit or pass an empty array for unscoped guidance (maximum 5 enabled unscoped entries per organization).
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
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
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
    return SecurityAgentGuidanceCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
