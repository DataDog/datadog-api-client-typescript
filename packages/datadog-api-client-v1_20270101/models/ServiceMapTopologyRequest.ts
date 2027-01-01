/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ServiceMapQuery } from "./ServiceMapQuery";
import { ServiceMapTopologyRequestRequestType } from "./ServiceMapTopologyRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Service Map Topology Request.
 */
export class ServiceMapTopologyRequest {
  /**
   * Service Map Query.
   */
  "query": ServiceMapQuery;
  /**
   * Request type discriminator.
   */
  "requestType": ServiceMapTopologyRequestRequestType;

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
      type: "ServiceMapQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "ServiceMapTopologyRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ServiceMapTopologyRequest.attributeTypeMap;
  }

  public constructor() {}
}
