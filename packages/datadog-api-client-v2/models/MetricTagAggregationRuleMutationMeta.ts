/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Metrics skipped by a create or update of a tag aggregation rule. Counts and messages are omitted when no metric was skipped for that reason.
 */
export class MetricTagAggregationRuleMutationMeta {
  /**
   * Number of requested metrics skipped because they have no tag configuration.
   */
  "metricsWithoutConfigCount"?: Int64;
  /**
   * Message about the metrics skipped for having no tag configuration.
   */
  "metricsWithoutConfigMessage"?: string;
  /**
   * Number of requested metrics skipped because they are not distributions or rates submitted through the Datadog Agent.
   */
  "unsupportedMetricTypeCount"?: Int64;
  /**
   * Message about the metrics skipped for their type or origin.
   */
  "unsupportedMetricTypeMessage"?: string;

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
    metricsWithoutConfigCount: {
      baseName: "metrics_without_config_count",
      type: "number",
      format: "int64",
    },
    metricsWithoutConfigMessage: {
      baseName: "metrics_without_config_message",
      type: "string",
    },
    unsupportedMetricTypeCount: {
      baseName: "unsupported_metric_type_count",
      type: "number",
      format: "int64",
    },
    unsupportedMetricTypeMessage: {
      baseName: "unsupported_metric_type_message",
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
    return MetricTagAggregationRuleMutationMeta.attributeTypeMap;
  }

  public constructor() {}
}
