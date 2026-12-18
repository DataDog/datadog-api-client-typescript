/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Result of a create, replace, or update of a filtering rule.
 */
export class MetricFilteringRuleMutationAttributes {
  /**
   * Number of requested entries that were filtered out and not saved.
   */
  "filteredOutEntriesCount": Int64;
  /**
   * Human-readable message about the filtered out entries. Omitted when `filtered_out_entries_count` is `0`.
   */
  "filteredOutEntriesMessage"?: string;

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
    filteredOutEntriesCount: {
      baseName: "filtered_out_entries_count",
      type: "number",
      required: true,
      format: "int64",
    },
    filteredOutEntriesMessage: {
      baseName: "filtered_out_entries_message",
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
    return MetricFilteringRuleMutationAttributes.attributeTypeMap;
  }

  public constructor() {}
}
