import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OIDCCloudAuthIntakeMappingDataResponse } from "./OIDCCloudAuthIntakeMappingDataResponse";

/**
 * Custom OIDC intake mapping response.
 */
export class OIDCCloudAuthIntakeMappingResponse {
  /**
   * Custom OIDC intake mapping resource.
   */
  "data": OIDCCloudAuthIntakeMappingDataResponse;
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
    data: {
      baseName: "data",
      type: "OIDCCloudAuthIntakeMappingDataResponse",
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
    return OIDCCloudAuthIntakeMappingResponse.attributeTypeMap;
  }

  public constructor() {}
}
