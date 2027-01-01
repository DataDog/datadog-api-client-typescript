/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HistogramRequestType } from "./HistogramRequestType";
import { MetricsHistogramQuery } from "./MetricsHistogramQuery";
import { RequestStyle } from "./RequestStyle";
import { WidgetNumberFormat } from "./WidgetNumberFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Metrics histogram request with number formatting and widget style.
 */
export class StyledMetricsHistogramRequest {
  /**
   * Widget Number Format.
   */
  "numberFormat"?: WidgetNumberFormat;
  /**
   * Metrics query configuration for histogram requests.
   */
  "query": MetricsHistogramQuery;
  /**
   * Histogram request type discriminator.
   */
  "requestType": HistogramRequestType;
  /**
   * Request Style.
   */
  "style"?: RequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    numberFormat: {
      baseName: "number_format",
      type: "WidgetNumberFormat",
    },
    query: {
      baseName: "query",
      type: "MetricsHistogramQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "HistogramRequestType",
      required: true,
    },
    style: {
      baseName: "style",
      type: "RequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return StyledMetricsHistogramRequest.attributeTypeMap;
  }

  public constructor() {}
}
