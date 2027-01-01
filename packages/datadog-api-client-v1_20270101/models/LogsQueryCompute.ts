/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CalendarInterval } from "./CalendarInterval";
import { EventsAggregator } from "./EventsAggregator";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Logs Query Compute.
 */
export class LogsQueryCompute {
  /**
   * Events Aggregator.
   */
  "aggregation": EventsAggregator;
  /**
   * Facet or attribute name.
   */
  "facet"?: string;
  /**
   * Aggregation rollup interval in milliseconds.
   */
  "interval"?: number;
  /**
   * Calendar Interval.
   */
  "rollup"?: CalendarInterval;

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
    facet: {
      baseName: "facet",
      type: "string",
    },
    interval: {
      baseName: "interval",
      type: "number",
      format: "double",
    },
    rollup: {
      baseName: "rollup",
      type: "CalendarInterval",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LogsQueryCompute.attributeTypeMap;
  }

  public constructor() {}
}
