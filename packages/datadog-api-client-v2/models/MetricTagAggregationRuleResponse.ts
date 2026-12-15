/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricTagAggregationRuleMeta } from "./MetricTagAggregationRuleMeta";
import { MetricTagAggregationRuleMetric } from "./MetricTagAggregationRuleMetric";
import { MetricTagAggregationRulePageLinks } from "./MetricTagAggregationRulePageLinks";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A tag aggregation rule: a page of its metrics, with the rule in meta.
 */
export class MetricTagAggregationRuleResponse {
  /**
   * Metrics in the rule.
   */
  "data": Array<MetricTagAggregationRuleMetric>;
  /**
   * Pagination links.
   */
  "links": MetricTagAggregationRulePageLinks;
  /**
   * Tag aggregation rule metadata.
   */
  "meta": MetricTagAggregationRuleMeta;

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
      type: "Array<MetricTagAggregationRuleMetric>",
      required: true,
    },
    links: {
      baseName: "links",
      type: "MetricTagAggregationRulePageLinks",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "MetricTagAggregationRuleMeta",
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
    return MetricTagAggregationRuleResponse.attributeTypeMap;
  }

  public constructor() {}
}
