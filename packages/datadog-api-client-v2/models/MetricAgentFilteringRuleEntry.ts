/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricAgentFilteringEntryType } from "./MetricAgentFilteringEntryType";
import { MetricFilteringRuleEntryAttributes } from "./MetricFilteringRuleEntryAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Entry of an Agent filtering rule.
 */
export class MetricAgentFilteringRuleEntry {
  /**
   * Attributes of an entry of a filtering rule.
   */
  "attributes": MetricFilteringRuleEntryAttributes;
  /**
   * Entry ID, equal to its value.
   */
  "id": string;
  /**
   * Agent filtering entry type.
   */
  "type": MetricAgentFilteringEntryType;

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
      type: "MetricFilteringRuleEntryAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MetricAgentFilteringEntryType",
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
    return MetricAgentFilteringRuleEntry.attributeTypeMap;
  }

  public constructor() {}
}
