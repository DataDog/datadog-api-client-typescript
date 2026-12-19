/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricPercentileAggregationRequestAttributes } from "./MetricPercentileAggregationRequestAttributes";
import { MetricPercentileAggregationType } from "./MetricPercentileAggregationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A percentile aggregation update for one distribution metric.
 */
export class MetricPercentileAggregationRequestData {
  /**
   * The requested percentile aggregation setting.
   */
  "attributes": MetricPercentileAggregationRequestAttributes;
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
      type: "MetricPercentileAggregationRequestAttributes",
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
    return MetricPercentileAggregationRequestData.attributeTypeMap;
  }

  public constructor() {}
}
