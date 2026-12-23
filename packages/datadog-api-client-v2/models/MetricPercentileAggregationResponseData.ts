/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricPercentileAggregationResponseAttributes } from "./MetricPercentileAggregationResponseAttributes";
import { MetricPercentileAggregationType } from "./MetricPercentileAggregationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The percentile aggregation resource for one distribution metric.
 */
export class MetricPercentileAggregationResponseData {
  /**
   * The percentile aggregation setting of a distribution metric.
   */
  "attributes": MetricPercentileAggregationResponseAttributes;
  /**
   * The metric name.
   */
  "id": string;
  /**
   * The type of percentile aggregation resource.
   */
  "type": MetricPercentileAggregationType;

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
      type: "MetricPercentileAggregationResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MetricPercentileAggregationType",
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
    return MetricPercentileAggregationResponseData.attributeTypeMap;
  }

  public constructor() {}
}
