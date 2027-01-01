/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { NetworkSankeyQuery } from "./NetworkSankeyQuery";
import { NetworkSankeyRequestRequestType } from "./NetworkSankeyRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Network Sankey Request.
 */
export class NetworkSankeyRequest {
  /**
   * Network Sankey Query.
   */
  "query": NetworkSankeyQuery;
  /**
   * Request type discriminator.
   */
  "requestType": NetworkSankeyRequestRequestType;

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
      type: "NetworkSankeyQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "NetworkSankeyRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return NetworkSankeyRequest.attributeTypeMap;
  }

  public constructor() {}
}
