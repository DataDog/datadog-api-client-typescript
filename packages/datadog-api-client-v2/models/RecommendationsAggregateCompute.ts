/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RecommendationsAggregateComputeType } from "./RecommendationsAggregateComputeType";
import { RecommendationsAggregateFunction } from "./RecommendationsAggregateFunction";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A value to compute for each bucket.
 */
export class RecommendationsAggregateCompute {
  /**
   * Aggregation to compute. `cardinality` counts distinct values; `pc75` to `pc99` are percentiles.
   */
  "aggregation": RecommendationsAggregateFunction;
  /**
   * Field to aggregate, for example `@potential_daily_savings`. Required for every aggregation except
   * `count`, where it can be omitted or set to `*` to count recommendations. Use `cardinality` of `@id`
   * to count distinct recommendations across generations.
   */
  "expression"?: string;
  /**
   * Width of each timeseries point, a whole number of days from `1d` to `3650d`, such as `1d` or `7d`.
   * Defaults to `1d`, where each point is one generation. A longer interval aggregates every generation
   * it covers. A timeseries can have at most 100 points, and all timeseries computes in a request must
   * use the same interval.
   */
  "interval"?: string;
  /**
   * Name of the compute in each bucket's `computes`. Defaults to `c` followed by the index of the
   * compute (`c0`, `c1`). Names must be unique.
   */
  "output"?: string;
  /**
   * `total` returns one value per bucket. `timeseries` returns one point per `interval`. Defaults to
   * `timeseries` when the time range holds more than one generation or `interval` is set, and to
   * `total` otherwise.
   */
  "type"?: RecommendationsAggregateComputeType;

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
      type: "RecommendationsAggregateFunction",
      required: true,
    },
    expression: {
      baseName: "expression",
      type: "string",
    },
    interval: {
      baseName: "interval",
      type: "string",
    },
    output: {
      baseName: "output",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "RecommendationsAggregateComputeType",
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
    return RecommendationsAggregateCompute.attributeTypeMap;
  }

  public constructor() {}
}
