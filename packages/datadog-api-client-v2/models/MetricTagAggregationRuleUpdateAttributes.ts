/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Tag aggregation rule update attributes.
 */
export class MetricTagAggregationRuleUpdateAttributes {
  /**
   * Names of the metrics to add. Metrics already in the rule are ignored; the others are skipped as on create.
   */
  "metricsToAdd"?: Array<string>;
  /**
   * Names of the metrics to remove.
   */
  "metricsToRemove"?: Array<string>;
  /**
   * New name of the tag aggregation rule. The name is kept when omitted or empty.
   */
  "ruleName"?: string;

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
    metricsToAdd: {
      baseName: "metrics_to_add",
      type: "Array<string>",
    },
    metricsToRemove: {
      baseName: "metrics_to_remove",
      type: "Array<string>",
    },
    ruleName: {
      baseName: "rule_name",
      type: "string",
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
    return MetricTagAggregationRuleUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
