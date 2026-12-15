import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The GeoIP processing attributes to change. Omitted attributes are left unchanged.
 */
export class RUMGeoIPProcessingUpdateAttributes {
  /**
   * If `true`, the geolocation attributes derived from the client IP are dropped from collected events.
   */
  "removeGeo"?: boolean;
  /**
   * If `true`, the client IP is dropped from collected events.
   */
  "removeIp"?: boolean;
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
    removeGeo: {
      baseName: "remove_geo",
      type: "boolean",
    },
    removeIp: {
      baseName: "remove_ip",
      type: "boolean",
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
    return RUMGeoIPProcessingUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
