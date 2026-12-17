/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a cloud integration account returned in responses. Secrets are never returned.
 */
export class CloudIntegrationAccountResponseAttributes {
  /**
   * Time the account was created.
   */
  "createdAt"?: Date;
  /**
   * Human-readable name of the cloud integration account.
   */
  "name": string;
  /**
   * Integration-specific settings of the account, validated against the integration's schema.
   */
  "settings": { [key: string]: any };
  /**
   * Time the account was last updated.
   */
  "updatedAt"?: Date;
  /**
   * Version of the account document, incremented on every write.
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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    settings: {
      baseName: "settings",
      type: "{ [key: string]: any; }",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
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
    return CloudIntegrationAccountResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
