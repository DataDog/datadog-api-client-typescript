/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DataProjectionQuery } from "./DataProjectionQuery";
import { DataProjectionRequestType } from "./DataProjectionRequestType";
import { GeomapPointsProjection } from "./GeomapPointsProjection";
import { RequestStyle } from "./RequestStyle";
import { TextFormattingRule } from "./TextFormattingRule";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Geomap Backend Points Request Data Projection.
 */
export class GeomapBackendPointsRequestDataProjection {
  /**
   * Conditional formatting rules.
   */
  "conditionalFormats"?: Array<ThresholdFormattingRule>;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Geomap Points Projection.
   */
  "projection": GeomapPointsProjection;
  /**
   * Data Projection Query.
   */
  "query": DataProjectionQuery;
  /**
   * Data projection request type discriminator.
   */
  "requestType": DataProjectionRequestType;
  /**
   * Request Style.
   */
  "style"?: RequestStyle;
  /**
   * Text formats.
   */
  "textFormats"?: Array<TextFormattingRule>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "Array<ThresholdFormattingRule>",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    projection: {
      baseName: "projection",
      type: "GeomapPointsProjection",
      required: true,
    },
    query: {
      baseName: "query",
      type: "DataProjectionQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "DataProjectionRequestType",
      required: true,
    },
    style: {
      baseName: "style",
      type: "RequestStyle",
    },
    textFormats: {
      baseName: "text_formats",
      type: "Array<TextFormattingRule>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GeomapBackendPointsRequestDataProjection.attributeTypeMap;
  }

  public constructor() {}
}
