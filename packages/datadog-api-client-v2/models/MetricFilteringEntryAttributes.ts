/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a cross-rule filtering entry.
 */
export class MetricFilteringEntryAttributes {
  /**
   * IDs of the rules of the same kind that contain the entry. For except-prefix and except-metric-name entries, these are the rules that declare the entry, not where it applies: exemptions are global.
   */
  "attachedPolicies"?: Array<string>;
  /**
   * When the entry was added to the rule in Unix seconds.
   */
  "updatedTimestamp"?: Int64;
  /**
   * Entry value. Prefix (`metric_<agent|server>_filtering_prefixes`) and except-prefix (`metric_<agent|server>_filtering_except_prefixes`) entries must be literal metric-name prefixes ending in `.` (for example, `myapp.` or `a.b.`), starting with a letter and containing only letters, digits, periods, and underscores. Wildcard `*` (including match-all `*` and glob syntax such as `myapp.*`) and partial prefixes without a trailing dot (such as `s` or `myapp`) are not allowed on writes. Exact metric name entries (`metric_<agent|server>_filtering_metric_names`, `metric_<agent|server>_filtering_except_metric_names`) remain exact metric names with no trailing dot required.
   */
  "value": string;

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
    attachedPolicies: {
      baseName: "attached_policies",
      type: "Array<string>",
    },
    updatedTimestamp: {
      baseName: "updated_timestamp",
      type: "number",
      format: "int64",
    },
    value: {
      baseName: "value",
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
    return MetricFilteringEntryAttributes.attributeTypeMap;
  }

  public constructor() {}
}
