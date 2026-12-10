/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingNotificationRuleAttributes } from "./FindingNotificationRuleAttributes";
import { FindingNotificationRuleType } from "./FindingNotificationRuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Notification rules control the notifications sent for Datadog security findings: which findings trigger a notification, and where it is sent.
 */
export class FindingNotificationRule {
  /**
   * The attributes of the notification rule.
   */
  "attributes": FindingNotificationRuleAttributes;
  /**
   * The ID of the notification rule.
   */
  "id": string;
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
      type: "FindingNotificationRuleAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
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
    return FindingNotificationRule.attributeTypeMap;
  }

  public constructor() {}
}
