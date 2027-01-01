/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DataProjectionRequestType } from "./DataProjectionRequestType";
import { EventsPlatformDataProjectionQuery } from "./EventsPlatformDataProjectionQuery";
import { PointPlotProjection } from "./PointPlotProjection";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Point Plot Data Projection Request.
 */
export class PointPlotDataProjectionRequest {
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Point Plot Projection.
   */
  "projection": PointPlotProjection;
  /**
   * Non-aggregated query over events platform data, matching data points directly
   */
  "query": EventsPlatformDataProjectionQuery;
  /**
   * Data projection request type discriminator.
   */
  "requestType": DataProjectionRequestType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    projection: {
      baseName: "projection",
      type: "PointPlotProjection",
      required: true,
    },
    query: {
      baseName: "query",
      type: "EventsPlatformDataProjectionQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "DataProjectionRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return PointPlotDataProjectionRequest.attributeTypeMap;
  }

  public constructor() {}
}
