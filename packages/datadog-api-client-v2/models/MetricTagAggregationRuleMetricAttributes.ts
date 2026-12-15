/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a metric in a tag aggregation rule.
 */
export class MetricTagAggregationRuleMetricAttributes {
  /**
   * Whether `tags` is an exclude list instead of an include list.
   */
  "excludeTagsMode": boolean;
  /**
   * Tags the Agent aggregates the metric down to, copied from the metric's tag configuration when the metric was added to the rule. Empty when that tag configuration had no tags. The Agent always keeps `host`.
   */
  "tags": Array<string>;
  /**
   * When the metric was added to the rule in Unix seconds.
   */
  "updatedTimestamp": Int64;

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
    excludeTagsMode: {
      baseName: "exclude_tags_mode",
      type: "boolean",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    updatedTimestamp: {
      baseName: "updated_timestamp",
      type: "number",
      required: true,
      format: "int64",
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
    return MetricTagAggregationRuleMetricAttributes.attributeTypeMap;
  }

  public constructor() {}
}
