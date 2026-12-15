import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { AWSCloudAuthIntakeMappingUpdateData } from "./AWSCloudAuthIntakeMappingUpdateData";

/**
 * Request to update an AWS cloud authentication intake mapping.
 */
export class AWSCloudAuthIntakeMappingUpdateRequest {
  /**
   * AWS intake mapping update data.
   */
  "data": AWSCloudAuthIntakeMappingUpdateData;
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
      type: "AWSCloudAuthIntakeMappingUpdateData",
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
    return AWSCloudAuthIntakeMappingUpdateRequest.attributeTypeMap;
  }

  public constructor() {}
}
