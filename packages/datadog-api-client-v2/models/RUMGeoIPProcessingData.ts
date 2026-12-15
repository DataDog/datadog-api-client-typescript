/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RUMGeoIPProcessingAttributes } from "./RUMGeoIPProcessingAttributes";
import { RUMGeoIPProcessingType } from "./RUMGeoIPProcessingType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The GeoIP processing configuration resource of a RUM application.
 */
export class RUMGeoIPProcessingData {
  /**
   * The GeoIP processing configuration of a RUM application.
   */
  "attributes": RUMGeoIPProcessingAttributes;
  /**
   * RUM application ID.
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
      type: "RUMGeoIPProcessingAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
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
    return RUMGeoIPProcessingData.attributeTypeMap;
  }

  public constructor() {}
}
