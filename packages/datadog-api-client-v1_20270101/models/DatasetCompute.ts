/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetAggregation } from "./DatasetAggregation";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Aggregation for a published analysis / managed resource query
 */
export class DatasetCompute {
  /**
   * Aggregation function for dataset queries.
   */
  "aggregation": DatasetAggregation;
  /**
   * The dataset column to aggregate over (may be undefined if the aggregator is 'count', in which case rows are counted)
   */
  "column"?: string;
  /**
   * The time bucket interval (in MS) to use if this is a time series query
   */
  "interval"?: number;
  /**
   * The name for this aggregation when it appears in the output table, or when used in an expression
   */
  "name": string;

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
      type: "DatasetAggregation",
      required: true,
    },
    column: {
      baseName: "column",
      type: "string",
    },
    interval: {
      baseName: "interval",
      type: "number",
      format: "double",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DatasetCompute.attributeTypeMap;
  }

  public constructor() {}
}
