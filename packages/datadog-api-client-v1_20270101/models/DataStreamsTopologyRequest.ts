/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DataStreamsTopologyQuery } from "./DataStreamsTopologyQuery";
import { DataStreamsTopologyRequestRequestType } from "./DataStreamsTopologyRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data Streams Topology Request.
 */
export class DataStreamsTopologyRequest {
  /**
   * Data Streams Topology Query.
   */
  "query": DataStreamsTopologyQuery;
  /**
   * Request type discriminator.
   */
  "requestType": DataStreamsTopologyRequestRequestType;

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
      type: "DataStreamsTopologyQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "DataStreamsTopologyRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DataStreamsTopologyRequest.attributeTypeMap;
  }

  public constructor() {}
}
