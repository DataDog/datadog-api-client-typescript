/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ChangeDuration } from "./ChangeDuration";
import { UserJourneyFunnelQuery } from "./UserJourneyFunnelQuery";
import { UserJourneyFunnelRequestRequestType } from "./UserJourneyFunnelRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * User Journey Funnel Request.
 */
export class UserJourneyFunnelRequest {
  /**
   * Segment IDs for comparison bars (one ID = one bar)
   */
  "comparisonSegments"?: Array<string>;
  /**
   * Specifies the duration of the comparison period used to retrieve past data.
   * This defines how far back in time the comparison should look.
   *
   * If the `type` is set to `'custom_timeframe'`, then the `custom_timeframe` field
   * must also be provided to define the specific comparison range.
   */
  "comparisonTime"?: ChangeDuration;
  /**
   * User Journey Funnel Query.
   */
  "query": UserJourneyFunnelQuery;
  /**
   * Request type discriminator.
   */
  "requestType": UserJourneyFunnelRequestRequestType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    comparisonSegments: {
      baseName: "comparison_segments",
      type: "Array<string>",
    },
    comparisonTime: {
      baseName: "comparison_time",
      type: "ChangeDuration",
    },
    query: {
      baseName: "query",
      type: "UserJourneyFunnelQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "UserJourneyFunnelRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return UserJourneyFunnelRequest.attributeTypeMap;
  }

  public constructor() {}
}
