/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricFilteringPageLinks } from "./MetricFilteringPageLinks";
import { MetricServerFilteringRuleEntry } from "./MetricServerFilteringRuleEntry";
import { MetricServerFilteringRuleMeta } from "./MetricServerFilteringRuleMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A Server filtering rule: a page of its entries, with the rule in meta.
 */
export class MetricServerFilteringRuleResponse {
  /**
   * Rule entries.
   */
  "data": Array<MetricServerFilteringRuleEntry>;
  /**
   * Pagination links.
   */
  "links": MetricFilteringPageLinks;
  /**
   * Server filtering rule metadata.
   */
  "meta": MetricServerFilteringRuleMeta;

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
      type: "Array<MetricServerFilteringRuleEntry>",
      required: true,
    },
    links: {
      baseName: "links",
      type: "MetricFilteringPageLinks",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "MetricServerFilteringRuleMeta",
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
    return MetricServerFilteringRuleResponse.attributeTypeMap;
  }

  public constructor() {}
}
