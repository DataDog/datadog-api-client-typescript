/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a cloud integration schema.
 */
export class CloudIntegrationSchemaAttributes {
  /**
   * Draft-07 JSON schema driving validation and UI forms for the integration's settings and secrets.
   */
  "schema": any;
  /**
   * Numeric source type ID of the integration, for ecosystem interop.
   */
  "sourceTypeId"?: number;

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
    schema: {
      baseName: "schema",
      type: "any",
      required: true,
    },
    sourceTypeId: {
      baseName: "source_type_id",
      type: "number",
      format: "int32",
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
    return CloudIntegrationSchemaAttributes.attributeTypeMap;
  }

  public constructor() {}
}
