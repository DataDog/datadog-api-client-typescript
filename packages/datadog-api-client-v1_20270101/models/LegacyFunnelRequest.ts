/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LegacyFunnelQuery } from "./LegacyFunnelQuery";
import { LegacyFunnelRequestRequestType } from "./LegacyFunnelRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The legacy funnel is still used by RUM Funnel users, but no further feature updates will be made to it.
 */
export class LegacyFunnelRequest {
  /**
   * The legacy funnel is still used by RUM Funnel users, but no further feature updates will be made to it.
   */
  "query": LegacyFunnelQuery;
  /**
   * Request type discriminator.
   */
  "requestType": LegacyFunnelRequestRequestType;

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
      type: "LegacyFunnelQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "LegacyFunnelRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LegacyFunnelRequest.attributeTypeMap;
  }

  public constructor() {}
}
