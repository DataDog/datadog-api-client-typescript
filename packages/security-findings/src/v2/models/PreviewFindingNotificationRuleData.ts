import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationRuleType } from "./FindingNotificationRuleType";
import { PreviewFindingNotificationRuleAttributes } from "./PreviewFindingNotificationRuleAttributes";

/**
 * The data of the notification rule preview request.
 */
export class PreviewFindingNotificationRuleData {
  /**
   * The attributes of the notification rule preview request.
   */
  "attributes": PreviewFindingNotificationRuleAttributes;
  /**
   * The JSON:API type for notification rules. It is shared with the notification rules endpoints at `/api/v2/security/vulnerabilities/notification_rules`, which read and write the same notification rules as this API.
   */
  "type": FindingNotificationRuleType;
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
      type: "PreviewFindingNotificationRuleAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "FindingNotificationRuleType",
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
    return PreviewFindingNotificationRuleData.attributeTypeMap;
  }

  public constructor() {}
}
