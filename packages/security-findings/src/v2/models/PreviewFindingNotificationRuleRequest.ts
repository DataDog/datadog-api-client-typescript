import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { PreviewFindingNotificationRuleData } from "./PreviewFindingNotificationRuleData";

/**
 * The body of the notification rule preview request.
 */
export class PreviewFindingNotificationRuleRequest {
  /**
   * The data of the notification rule preview request.
   */
  "data": PreviewFindingNotificationRuleData;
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
      type: "PreviewFindingNotificationRuleData",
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
    return PreviewFindingNotificationRuleRequest.attributeTypeMap;
  }

  public constructor() {}
}
