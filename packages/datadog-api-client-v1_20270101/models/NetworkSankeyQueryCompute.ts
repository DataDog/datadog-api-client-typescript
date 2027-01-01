/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsAggregator } from "./EventsAggregator";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Aggregation computation configuration.
 */
export class NetworkSankeyQueryCompute {
  /**
   * Events Aggregator.
   */
  "aggregation": EventsAggregator;
  /**
   * Metric.
   */
  "metric": string;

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
    metric: {
      baseName: "metric",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return NetworkSankeyQueryCompute.attributeTypeMap;
  }

  public constructor() {}
}
