/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OIDCCloudAuthIntakeMappingAttributesResponse } from "./OIDCCloudAuthIntakeMappingAttributesResponse";
import { OIDCCloudAuthIntakeMappingType } from "./OIDCCloudAuthIntakeMappingType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Custom OIDC intake mapping resource.
 */
export class OIDCCloudAuthIntakeMappingDataResponse {
  /**
   * Stored Custom OIDC intake mapping attributes.
   */
  "attributes": OIDCCloudAuthIntakeMappingAttributesResponse;
  /**
   * Unique resource identifier.
   */
  "id": string;
  /**
   * Resource type for a Custom OIDC intake mapping.
   */
  "type": OIDCCloudAuthIntakeMappingType;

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
      type: "OIDCCloudAuthIntakeMappingAttributesResponse",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "OIDCCloudAuthIntakeMappingType",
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
    return OIDCCloudAuthIntakeMappingDataResponse.attributeTypeMap;
  }

  public constructor() {}
}
