/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BetweenModeQuery } from "./BetweenModeQuery";
import { JourneyMapVizRequestRequestType } from "./JourneyMapVizRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Journey Map Viz Request.
 */
export class JourneyMapVizRequest {
  /**
   * Journey Map query visualizing paths between two funnel steps.
   */
  "query": BetweenModeQuery;
  /**
   * Request type discriminator.
   */
  "requestType": JourneyMapVizRequestRequestType;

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
      type: "BetweenModeQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "JourneyMapVizRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return JourneyMapVizRequest.attributeTypeMap;
  }

  public constructor() {}
}
