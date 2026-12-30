/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ListRulesResponseDataItem } from "./ListRulesResponseDataItem";
import { ListRulesResponseLinks } from "./ListRulesResponseLinks";
import { RuleResponseIncludedItem } from "./RuleResponseIncludedItem";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Scorecard rules response.
 */
export class ListRulesResponse {
  /**
   * Array of rule details.
   */
  "data"?: Array<ListRulesResponseDataItem>;
  /**
   * Resources related to the returned rules. On create and update, it holds the rule's `policy_scope` when the rule has one; a `ddsql` rule saved without a scope has none.
   * On list, it holds the resources requested with `include`.
   */
  "included"?: Array<RuleResponseIncludedItem>;
  /**
   * Links attributes.
   */
  "links"?: ListRulesResponseLinks;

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
      type: "Array<ListRulesResponseDataItem>",
    },
    included: {
      baseName: "included",
      type: "Array<RuleResponseIncludedItem>",
    },
    links: {
      baseName: "links",
      type: "ListRulesResponseLinks",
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
    return ListRulesResponse.attributeTypeMap;
  }

  public constructor() {}
}
