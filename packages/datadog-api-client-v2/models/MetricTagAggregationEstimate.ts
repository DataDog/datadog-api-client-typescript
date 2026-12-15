/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricTagAggregationEstimateAttributes } from "./MetricTagAggregationEstimateAttributes";
import { MetricTagAggregationEstimateType } from "./MetricTagAggregationEstimateType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Tag aggregation estimate for one metric.
 */
export class MetricTagAggregationEstimate {
  /**
   * Attributes of a tag aggregation estimate. Cardinalities are Ingested timeseries, without the distribution multiplier.
   */
  "attributes": MetricTagAggregationEstimateAttributes;
  /**
   * Metric name.
   */
  "id": string;
  /**
   * Tag aggregation estimate resource type.
   */
  "type": MetricTagAggregationEstimateType;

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
    attributes: {
      baseName: "attributes",
      type: "MetricTagAggregationEstimateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MetricTagAggregationEstimateType",
      required: true,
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
    return MetricTagAggregationEstimate.attributeTypeMap;
  }

  public constructor() {}
}
