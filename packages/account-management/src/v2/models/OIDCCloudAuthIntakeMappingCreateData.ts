import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { OIDCCloudAuthIntakeMappingCreateAttributes } from "./OIDCCloudAuthIntakeMappingCreateAttributes";
import { OIDCCloudAuthIntakeMappingType } from "./OIDCCloudAuthIntakeMappingType";

/**
 * Custom OIDC intake mapping creation data.
 */
export class OIDCCloudAuthIntakeMappingCreateData {
  /**
   * Attributes for creating a Custom OIDC intake mapping.
   */
  "attributes": OIDCCloudAuthIntakeMappingCreateAttributes;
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
      type: "OIDCCloudAuthIntakeMappingCreateAttributes",
      required: true,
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
    return OIDCCloudAuthIntakeMappingCreateData.attributeTypeMap;
  }

  public constructor() {}
}
