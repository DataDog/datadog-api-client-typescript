import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationRule } from "./FindingNotificationRule";

/**
 * Response containing a single notification rule.
 */
export class FindingNotificationRuleResponse {
  /**
   * Notification rules control the notifications sent for Datadog security findings: which findings trigger a notification, and where it is sent.
   */
  "data": FindingNotificationRule;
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
      type: "FindingNotificationRule",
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
    return FindingNotificationRuleResponse.attributeTypeMap;
  }

  public constructor() {}
}
