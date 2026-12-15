import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OIDCCloudAuthIntakeMappingAttributesResponse } from "./OIDCCloudAuthIntakeMappingAttributesResponse";
import { OIDCCloudAuthIntakeMappingType } from "./OIDCCloudAuthIntakeMappingType";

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
