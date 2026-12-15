import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { CreateFindingNotificationRuleAttributes } from "./CreateFindingNotificationRuleAttributes";
import { FindingNotificationRuleType } from "./FindingNotificationRuleType";

/**
 * The data of the notification rule create request.
 */
export class CreateFindingNotificationRuleData {
  /**
   * The attributes of the notification rule create request.
   */
  "attributes": CreateFindingNotificationRuleAttributes;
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
      type: "CreateFindingNotificationRuleAttributes",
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
    return CreateFindingNotificationRuleData.attributeTypeMap;
  }

  public constructor() {}
}
