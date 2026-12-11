import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OIDCCloudAuthIntakeMappingDataResponse } from "./OIDCCloudAuthIntakeMappingDataResponse";

/**
 * List of Custom OIDC intake mapping resources.
 */
export class OIDCCloudAuthIntakeMappingsResponse {
  /**
   * Custom OIDC intake mappings in the organization.
   */
  "data": Array<OIDCCloudAuthIntakeMappingDataResponse>;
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
      type: "Array<OIDCCloudAuthIntakeMappingDataResponse>",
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
    return OIDCCloudAuthIntakeMappingsResponse.attributeTypeMap;
  }

  public constructor() {}
}
