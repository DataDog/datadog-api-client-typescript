/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricTagAggregationRuleMetricAttributes } from "./MetricTagAggregationRuleMetricAttributes";
import { MetricTagAggregationRuleMetricType } from "./MetricTagAggregationRuleMetricType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Metric in a tag aggregation rule.
 */
export class MetricTagAggregationRuleMetric {
  /**
   * Attributes of a metric in a tag aggregation rule.
   */
  "attributes": MetricTagAggregationRuleMetricAttributes;
  /**
   * Metric name.
   */
  "id": string;
  /**
   * Tag aggregation rule metric resource type.
   */
  "type": MetricTagAggregationRuleMetricType;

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
      type: "MetricTagAggregationRuleMetricAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MetricTagAggregationRuleMetricType",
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
    return MetricTagAggregationRuleMetric.attributeTypeMap;
  }

  public constructor() {}
}
