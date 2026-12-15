import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMGeoIPProcessingType } from "./RUMGeoIPProcessingType";
import { RUMGeoIPProcessingUpdateAttributes } from "./RUMGeoIPProcessingUpdateAttributes";

/**
 * The GeoIP processing configuration to set on a RUM application.
 */
export class RUMGeoIPProcessingUpdateData {
  /**
   * The GeoIP processing attributes to change. Omitted attributes are left unchanged.
   */
  "attributes": RUMGeoIPProcessingUpdateAttributes;
  /**
   * The RUM application ID. Must match the `app_id` path parameter.
   */
  "id": string;
  /**
   * The resource type. The value must be `rum_geoip_processing`.
   */
  "type": RUMGeoIPProcessingType;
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
      type: "RUMGeoIPProcessingUpdateAttributes",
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
      type: "RUMGeoIPProcessingType",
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
    return RUMGeoIPProcessingUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
