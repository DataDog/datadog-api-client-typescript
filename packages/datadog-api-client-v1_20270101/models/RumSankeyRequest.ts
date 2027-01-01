/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RumSankeyQuery } from "./RumSankeyQuery";
import { RumSankeyRequestRequestType } from "./RumSankeyRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Rum Sankey Request.
 */
export class RumSankeyRequest {
  /**
   * Rum Sankey Query.
   */
  "query": RumSankeyQuery;
  /**
   * Request type discriminator.
   */
  "requestType": RumSankeyRequestRequestType;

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
      type: "RumSankeyQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "RumSankeyRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RumSankeyRequest.attributeTypeMap;
  }

  public constructor() {}
}
