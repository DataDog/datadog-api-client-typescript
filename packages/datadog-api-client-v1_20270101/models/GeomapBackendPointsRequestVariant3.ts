/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapRequestStyle } from "./GeomapRequestStyle";
import { ListStreamColumn } from "./ListStreamColumn";
import { ListStreamResponseFormat } from "./ListStreamResponseFormat";
import { ProductAnalyticsStreamQuery } from "./ProductAnalyticsStreamQuery";
import { TextFormattingRule } from "./TextFormattingRule";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Geomap Backend Points Request Variant3.
 */
export class GeomapBackendPointsRequestVariant3 {
  /**
   * Columns to display.
   */
  "columns": Array<ListStreamColumn>;
  /**
   * Threshold (numeric) conditional formatting rules may be used by the regions layer or the points layer.
   */
  "conditionalFormats"?: Array<ThresholdFormattingRule>;
  /**
   * Product Analytics Stream Query.
   */
  "query": ProductAnalyticsStreamQuery;
  /**
   * Event list response format discriminator.
   */
  "responseFormat": ListStreamResponseFormat;
  /**
   * Geomap Request Style.
   */
  "style"?: GeomapRequestStyle;
  /**
   * Text formatting rules may be used by the points layer.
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
    columns: {
      baseName: "columns",
      type: "Array<ListStreamColumn>",
      required: true,
    },
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "Array<ThresholdFormattingRule>",
    },
    query: {
      baseName: "query",
      type: "ProductAnalyticsStreamQuery",
      required: true,
    },
    responseFormat: {
      baseName: "response_format",
      type: "ListStreamResponseFormat",
      required: true,
    },
    style: {
      baseName: "style",
      type: "GeomapRequestStyle",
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
    return GeomapBackendPointsRequestVariant3.attributeTypeMap;
  }

  public constructor() {}
}
