/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DataProjectionRequestType } from "./DataProjectionRequestType";
import { EventsPlatformDataProjectionQuery } from "./EventsPlatformDataProjectionQuery";
import { ScatterplotProjection } from "./ScatterplotProjection";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Scatterplot Backend Table Request Data Projection.
 */
export class ScatterplotBackendTableRequestDataProjection {
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Determines the mapping of dataset dimensions to a scatterplot dimension.
   *
   * For example:
   *  type: 'scatterplot',
   *  dimensions: [
   *      {column: 'service', dimension: 'group'},
   *      {column: 'rows_count', dimension: 'x'},
   *      {column: 'queryDuration', dimension: 'y'},
   *  ]
   */
  "projection": ScatterplotProjection;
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
      type: "ScatterplotProjection",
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
    return ScatterplotBackendTableRequestDataProjection.attributeTypeMap;
  }

  public constructor() {}
}
