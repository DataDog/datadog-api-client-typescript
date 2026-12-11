import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationRuleListPageInfo } from "./FindingNotificationRuleListPageInfo";

/**
 * Metadata for the list of notification rules.
 */
export class FindingNotificationRuleListMeta {
  /**
   * Pagination information for the list of notification rules.
   */
  "page": FindingNotificationRuleListPageInfo;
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
    page: {
      baseName: "page",
      type: "FindingNotificationRuleListPageInfo",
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
    return FindingNotificationRuleListMeta.attributeTypeMap;
  }

  public constructor() {}
}
