/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricTagAggregationRuleMutationMeta } from "./MetricTagAggregationRuleMutationMeta";
import { MetricTagAggregationRuleSummary } from "./MetricTagAggregationRuleSummary";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Tag aggregation rule mutation response.
 */
export class MetricTagAggregationRuleMutationResponse {
  /**
   * Tag aggregation rule summary.
   */
  "data": MetricTagAggregationRuleSummary;
  /**
   * Metrics skipped by a create or update of a tag aggregation rule. Counts and messages are omitted when no metric was skipped for that reason.
   */
  "meta": MetricTagAggregationRuleMutationMeta;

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
    data: {
      baseName: "data",
      type: "MetricTagAggregationRuleSummary",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "MetricTagAggregationRuleMutationMeta",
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
    return MetricTagAggregationRuleMutationResponse.attributeTypeMap;
  }

  public constructor() {}
}
