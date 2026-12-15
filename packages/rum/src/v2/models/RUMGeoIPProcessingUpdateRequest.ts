import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMGeoIPProcessingUpdateData } from "./RUMGeoIPProcessingUpdateData";

/**
 * The GeoIP processing configuration update request body.
 */
export class RUMGeoIPProcessingUpdateRequest {
  /**
   * The GeoIP processing configuration to set on a RUM application.
   */
  "data": RUMGeoIPProcessingUpdateData;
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
      type: "RUMGeoIPProcessingUpdateData",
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
    return RUMGeoIPProcessingUpdateRequest.attributeTypeMap;
  }

  public constructor() {}
}
