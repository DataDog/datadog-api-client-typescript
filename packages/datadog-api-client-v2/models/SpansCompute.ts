/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SpansAggregationFunction } from "./SpansAggregationFunction";
import { SpansComputeType } from "./SpansComputeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A compute rule to compute metrics or timeseries.
 * All computes in a request must have the same `type` (defaults to `total` when omitted),
 * and `timeseries` computes must use the same `interval`.
 * To get both totals and timeseries, send separate requests.
 * In a timeseries compute, time buckets with no matching spans are omitted rather than returned as zero,
 * and a query that matches nothing returns no bucket.
 * A measure compute over spans that do not carry the measure, including a misspelled measure name,
 * returns no bucket and no error. To tell the two cases apart, add a `count` compute.
 * Buckets then come back with their count, and the measure's value is left out of `compute` for groups that lack it.
 */
export class SpansCompute {
  /**
   * An aggregation function.
   */
  "aggregation": SpansAggregationFunction;
  /**
   * The time buckets' size (only used for type=timeseries)
   * Defaults to a resolution of 150 points.
   */
  "interval"?: string;
  /**
   * The metric to use.
   */
  "metric"?: string;
  /**
   * The type of compute.
   */
  "type"?: SpansComputeType;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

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
      type: "SpansAggregationFunction",
      required: true,
    },
    interval: {
      baseName: "interval",
      type: "string",
    },
    metric: {
      baseName: "metric",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "SpansComputeType",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SpansCompute.attributeTypeMap;
  }

  public constructor() {}
}
