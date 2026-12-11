import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationPreviewResult } from "./FindingNotificationPreviewResult";

/**
 * The attributes of the notification preview response.
 */
export class FindingNotificationPreviewResponseAttributes {
  /**
   * The preview results, one per finding type in the rule.
   */
  "previewResults": Array<FindingNotificationPreviewResult>;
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
    previewResults: {
      baseName: "preview_results",
      type: "Array<FindingNotificationPreviewResult>",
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
    return FindingNotificationPreviewResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
