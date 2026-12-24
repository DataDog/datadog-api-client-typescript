/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CalendarInterval } from "./CalendarInterval";
import { EventsAggregator } from "./EventsAggregator";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Product Analytics Compute.
 */
export class ProductAnalyticsCompute {
  /**
   * Events Aggregator.
   */
  "aggregation": EventsAggregator;
  /**
   * Time interval for timeseries queries in milliseconds
   */
  "interval"?: number;
  /**
   * The metric to compute on (e.g., '@usr.id', '@duration')
   */
  "metric"?: string;
  /**
   * Calendar Interval.
   */
  "rollup"?: CalendarInterval;
  /**
   * The source of the metric (e.g., for audience filter group-bys)
   */
  "source"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    aggregation: {
      baseName: "aggregation",
      type: "EventsAggregator",
      required: true,
    },
    interval: {
      baseName: "interval",
      type: "number",
      format: "double",
    },
    metric: {
      baseName: "metric",
      type: "string",
    },
    rollup: {
      baseName: "rollup",
      type: "CalendarInterval",
    },
    source: {
      baseName: "source",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ProductAnalyticsCompute.attributeTypeMap;
  }

  public constructor() {}
}
