/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CalendarInterval } from "./CalendarInterval";
import { EventsAggregator } from "./EventsAggregator";
import { GraphTarget } from "./GraphTarget";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Aggregation computation configuration.
 */
export class FormulaGraphQueryCompute {
  /**
   * Events Aggregator.
   */
  "aggregation": EventsAggregator;
  /**
   * Aggregation rollup interval in milliseconds.
   */
  "interval"?: number;
  /**
   * Metric.
   */
  "metric"?: string;
  /**
   * Name.
   */
  "name"?: string;
  /**
   * Calendar Interval.
   */
  "rollup"?: CalendarInterval;
  /**
   * Targets either a specific step or a path between steps in a funnel analysis for FormulaGraphQuery `compute` or `group_by`.
   *
   * Use this for flexible queries that focus on either individual steps or transitions between them in the graph.
   */
  "target"?: GraphTarget;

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
    name: {
      baseName: "name",
      type: "string",
    },
    rollup: {
      baseName: "rollup",
      type: "CalendarInterval",
    },
    target: {
      baseName: "target",
      type: "GraphTarget",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaGraphQueryCompute.attributeTypeMap;
  }

  public constructor() {}
}
