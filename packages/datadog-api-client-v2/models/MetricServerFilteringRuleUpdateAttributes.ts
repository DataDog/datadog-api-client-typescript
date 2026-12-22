/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricServerFilteringEntryInput } from "./MetricServerFilteringEntryInput";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Server filtering rule update attributes.
 */
export class MetricServerFilteringRuleUpdateAttributes {
  /**
   * Entries to add.
   */
  "entriesToAdd"?: Array<MetricServerFilteringEntryInput>;
  /**
   * Entries to remove.
   */
  "entriesToRemove"?: Array<MetricServerFilteringEntryInput>;
  /**
   * Name of the filtering rule.
   */
  "name"?: string;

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
    entriesToAdd: {
      baseName: "entries_to_add",
      type: "Array<MetricServerFilteringEntryInput>",
    },
    entriesToRemove: {
      baseName: "entries_to_remove",
      type: "Array<MetricServerFilteringEntryInput>",
    },
    name: {
      baseName: "name",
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
    return MetricServerFilteringRuleUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
