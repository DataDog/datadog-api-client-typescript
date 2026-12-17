/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CloudIntegrationSchemaAttributes } from "./CloudIntegrationSchemaAttributes";
import { CloudIntegrationSchemaType } from "./CloudIntegrationSchemaType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data envelope of a cloud integration schema.
 */
export class CloudIntegrationSchemaResponseData {
  /**
   * Attributes of a cloud integration schema.
   */
  "attributes": CloudIntegrationSchemaAttributes;
  /**
   * The integration slug the schema belongs to.
   */
  "id": string;
  /**
   * The type of the cloud integration schema resource. Always `integration-schema`.
   */
  "type": CloudIntegrationSchemaType;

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
    attributes: {
      baseName: "attributes",
      type: "CloudIntegrationSchemaAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "CloudIntegrationSchemaType",
      required: true,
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
    return CloudIntegrationSchemaResponseData.attributeTypeMap;
  }

  public constructor() {}
}
