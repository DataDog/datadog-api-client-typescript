/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HistogramRequestType } from "./HistogramRequestType";
import { MetricsHistogramQuery } from "./MetricsHistogramQuery";
import { WidgetNumberFormat } from "./WidgetNumberFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Defines a query over metrics points that returns a histogram
 * This request format is used for histogram-of-points queries, which visualize the total counts of how many of the raw data points of the metric fall into each histogram bin. This is usually the 'standard' way of thinking about a histogram. But it is distinct from histogram-of-groups queries (which were implemented first) that first compute a grouped aggregation over the points, and then visualize the count of how many _groups_ fall into each histogram bin.
 */
export class MetricsHistogramRequest {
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
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return MetricsHistogramRequest.attributeTypeMap;
  }

  public constructor() {}
}
