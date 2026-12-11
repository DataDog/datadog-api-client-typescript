import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationPreviewStatus } from "./FindingNotificationPreviewStatus";
import { FindingNotificationRuleFindingType } from "./FindingNotificationRuleFindingType";

/**
 * The preview result for a single finding type.
 */
export class FindingNotificationPreviewResult {
  /**
   * The type of security finding that the notification rule applies to.
   */
  "findingType": FindingNotificationRuleFindingType;
  /**
   * The notification status for the given finding type. `success` means a matching finding was found and the test notification was queued. `default` means no matching finding was found and a placeholder test notification was queued instead. `error` means the test notification couldn't be built or queued. A queued notification can still fail to reach its target later; the response doesn't report it.
   */
  "notificationStatus": FindingNotificationPreviewStatus;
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
    findingType: {
      baseName: "finding_type",
      type: "FindingNotificationRuleFindingType",
      required: true,
    },
    notificationStatus: {
      baseName: "notification_status",
      type: "FindingNotificationPreviewStatus",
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
    return FindingNotificationPreviewResult.attributeTypeMap;
  }

  public constructor() {}
}
