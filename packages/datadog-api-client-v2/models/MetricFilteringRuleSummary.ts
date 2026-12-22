/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricFilteringRuleLinks } from "./MetricFilteringRuleLinks";
import { MetricFilteringRuleSummaryAttributes } from "./MetricFilteringRuleSummaryAttributes";
import { MetricFilteringRuleType } from "./MetricFilteringRuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Agent or Server filtering rule summary.
 */
export class MetricFilteringRuleSummary {
  /**
   * Attributes of a combined filtering rule summary.
   */
  "attributes": MetricFilteringRuleSummaryAttributes;
  /**
   * Rule ID.
   */
  "id": string;
  /**
   * Links of a filtering rule resource.
   */
  "links": MetricFilteringRuleLinks;
  /**
   * Filtering rule resource type.
   */
  "type": MetricFilteringRuleType;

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
      type: "MetricFilteringRuleSummaryAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    links: {
      baseName: "links",
      type: "MetricFilteringRuleLinks",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MetricFilteringRuleType",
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
    return MetricFilteringRuleSummary.attributeTypeMap;
  }

  public constructor() {}
}
