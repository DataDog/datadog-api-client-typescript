/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Tag aggregation rule create attributes.
 */
export class MetricTagAggregationRuleCreateAttributes {
  /**
   * Names of the metrics to aggregate. Only distributions and rates submitted through the Datadog Agent, with a tag configuration, are added; the others are skipped and counted in the response.
   */
  "metricNames": Array<string>;
  /**
   * Name of the tag aggregation rule.
   */
  "ruleName": string;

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
    metricNames: {
      baseName: "metric_names",
      type: "Array<string>",
      required: true,
    },
    ruleName: {
      baseName: "rule_name",
      type: "string",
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
    return MetricTagAggregationRuleCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
