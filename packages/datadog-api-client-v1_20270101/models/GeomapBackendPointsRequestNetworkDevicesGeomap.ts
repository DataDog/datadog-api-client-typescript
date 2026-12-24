/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapBackendPointsRequestNetworkDevicesGeomapQuery } from "./GeomapBackendPointsRequestNetworkDevicesGeomapQuery";
import { GeomapBackendPointsRequestNetworkDevicesGeomapRequestType } from "./GeomapBackendPointsRequestNetworkDevicesGeomapRequestType";
import { GeomapBackendPointsRequestNetworkDevicesGeomapResponseFormat } from "./GeomapBackendPointsRequestNetworkDevicesGeomapResponseFormat";
import { GeomapRequestStyle } from "./GeomapRequestStyle";
import { TextFormattingRule } from "./TextFormattingRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Geomap Backend Points Request Network Devices Geomap.
 */
export class GeomapBackendPointsRequestNetworkDevicesGeomap {
  /**
   * Geomap Backend Points Request Network Devices Geomap Query.
   */
  "query": GeomapBackendPointsRequestNetworkDevicesGeomapQuery;
  /**
   * Request type discriminator.
   */
  "requestType": GeomapBackendPointsRequestNetworkDevicesGeomapRequestType;
  /**
   * Response format for the request.
   */
  "responseFormat": GeomapBackendPointsRequestNetworkDevicesGeomapResponseFormat;
  /**
   * Geomap Request Style.
   */
  "style"?: GeomapRequestStyle;
  /**
   * Text formats.
   */
  "textFormats"?: Array<TextFormattingRule>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    query: {
      baseName: "query",
      type: "GeomapBackendPointsRequestNetworkDevicesGeomapQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "GeomapBackendPointsRequestNetworkDevicesGeomapRequestType",
      required: true,
    },
    responseFormat: {
      baseName: "response_format",
      type: "GeomapBackendPointsRequestNetworkDevicesGeomapResponseFormat",
      required: true,
    },
    style: {
      baseName: "style",
      type: "GeomapRequestStyle",
    },
    textFormats: {
      baseName: "text_formats",
      type: "Array<TextFormattingRule>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GeomapBackendPointsRequestNetworkDevicesGeomap.attributeTypeMap;
  }

  public constructor() {}
}
