/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricAgentFilteringRuleEntry } from "./MetricAgentFilteringRuleEntry";
import { MetricAgentFilteringRuleMeta } from "./MetricAgentFilteringRuleMeta";
import { MetricFilteringPageLinks } from "./MetricFilteringPageLinks";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * An Agent filtering rule: a page of its entries, with the rule in meta.
 */
export class MetricAgentFilteringRuleResponse {
  /**
   * Rule entries.
   */
  "data": Array<MetricAgentFilteringRuleEntry>;
  /**
   * Pagination links.
   */
  "links": MetricFilteringPageLinks;
  /**
   * Agent filtering rule metadata.
   */
  "meta": MetricAgentFilteringRuleMeta;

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
      type: "Array<MetricAgentFilteringRuleEntry>",
      required: true,
    },
    links: {
      baseName: "links",
      type: "MetricFilteringPageLinks",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "MetricAgentFilteringRuleMeta",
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
    return MetricAgentFilteringRuleResponse.attributeTypeMap;
  }

  public constructor() {}
}
