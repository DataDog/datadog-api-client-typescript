/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The GeoIP processing configuration of a RUM application.
 */
export class RUMGeoIPProcessingAttributes {
  /**
   * If `true`, the geolocation attributes derived from the client IP are dropped from collected events.
   */
  "removeGeo": boolean;
  /**
   * If `true`, the client IP is dropped from collected events.
   */
  "removeIp": boolean;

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
      required: true,
    },
    removeIp: {
      baseName: "remove_ip",
      type: "boolean",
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
    return RUMGeoIPProcessingAttributes.attributeTypeMap;
  }

  public constructor() {}
}
