import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationPreviewResponseData } from "./FindingNotificationPreviewResponseData";

/**
 * The response of the notification preview request.
 */
export class FindingNotificationPreviewResponse {
  /**
   * The data of the notification preview response.
   */
  "data": FindingNotificationPreviewResponseData;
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
      type: "FindingNotificationPreviewResponseData",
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
    return FindingNotificationPreviewResponse.attributeTypeMap;
  }

  public constructor() {}
}
