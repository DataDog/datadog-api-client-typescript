/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SloListQuery } from "./SloListQuery";
import { SloListRequestRequestType } from "./SloListRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Slo List Request.
 */
export class SloListRequest {
  /**
   * Slo List Query.
   */
  "query": SloListQuery;
  /**
   * Request type discriminator.
   */
  "requestType": SloListRequestRequestType;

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
      type: "SloListQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "SloListRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SloListRequest.attributeTypeMap;
  }

  public constructor() {}
}
