import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMGeoIPProcessingData } from "./RUMGeoIPProcessingData";

/**
 * The GeoIP processing configuration response body.
 */
export class RUMGeoIPProcessingResponse {
  /**
   * The GeoIP processing configuration resource of a RUM application.
   */
  "data": RUMGeoIPProcessingData;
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
      type: "RUMGeoIPProcessingData",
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
    return RUMGeoIPProcessingResponse.attributeTypeMap;
  }

  public constructor() {}
}
