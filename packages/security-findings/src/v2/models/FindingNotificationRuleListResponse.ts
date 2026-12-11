import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationRule } from "./FindingNotificationRule";
import { FindingNotificationRuleListLinks } from "./FindingNotificationRuleListLinks";
import { FindingNotificationRuleListMeta } from "./FindingNotificationRuleListMeta";

/**
 * The list of notification rules, with pagination metadata.
 */
export class FindingNotificationRuleListResponse {
  /**
   * The list of notification rules.
   */
  "data": Array<FindingNotificationRule>;
  /**
   * Pagination links for the list of notification rules.
   */
  "links": FindingNotificationRuleListLinks;
  /**
   * Metadata for the list of notification rules.
   */
  "meta": FindingNotificationRuleListMeta;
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
      type: "Array<FindingNotificationRule>",
      required: true,
    },
    links: {
      baseName: "links",
      type: "FindingNotificationRuleListLinks",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "FindingNotificationRuleListMeta",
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
    return FindingNotificationRuleListResponse.attributeTypeMap;
  }

  public constructor() {}
}
