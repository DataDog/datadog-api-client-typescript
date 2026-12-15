import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { UpdateFindingNotificationRuleData } from "./UpdateFindingNotificationRuleData";

/**
 * The body of the notification rule update request.
 */
export class UpdateFindingNotificationRuleRequest {
  /**
   * The data of the notification rule update request. The `id` must match the `notification_rule_id` path parameter.
   */
  "data": UpdateFindingNotificationRuleData;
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
      type: "UpdateFindingNotificationRuleData",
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
    return UpdateFindingNotificationRuleRequest.attributeTypeMap;
  }

  public constructor() {}
}
