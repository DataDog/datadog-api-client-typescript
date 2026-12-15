import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { FindingNotificationRuleAggregation } from "./FindingNotificationRuleAggregation";
import { FindingNotificationRuleRouting } from "./FindingNotificationRuleRouting";
import { FindingNotificationRuleScope } from "./FindingNotificationRuleScope";
import { FindingNotificationRuleUser } from "./FindingNotificationRuleUser";

/**
 * The attributes of the notification rule.
 */
export class FindingNotificationRuleAttributes {
  /**
   * How the rule groups notifications. When the window is not `0`, all new findings within the window are sent as one notification.
   */
  "aggregation": FindingNotificationRuleAggregation;
  /**
   * The Unix timestamp in milliseconds (UTC) when the notification rule was created.
   */
  "createdAt": number;
  /**
   * The user who created or last modified the notification rule.
   */
  "createdBy": FindingNotificationRuleUser;
  /**
   * Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications.
   */
  "enabled": boolean;
  /**
   * The Unix timestamp in milliseconds (UTC) when the notification rule was last modified.
   */
  "modifiedAt": number;
  /**
   * The user who created or last modified the notification rule.
   */
  "modifiedBy": FindingNotificationRuleUser;
  /**
   * The name of the notification rule.
   */
  "name": string;
  /**
   * The routing configuration for the notification rule: either manual routing with the targets to notify, or dynamic routing with a fallback target.
   */
  "routing": FindingNotificationRuleRouting;
  /**
   * The findings the rule sends notifications for, by finding types and an optional search query.
   */
  "rule": FindingNotificationRuleScope;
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
    aggregation: {
      baseName: "aggregation",
      type: "FindingNotificationRuleAggregation",
      required: true,
    },
    createdAt: {
      baseName: "created_at",
      type: "number",
      required: true,
      format: "int64",
    },
    createdBy: {
      baseName: "created_by",
      type: "FindingNotificationRuleUser",
      required: true,
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "number",
      required: true,
      format: "int64",
    },
    modifiedBy: {
      baseName: "modified_by",
      type: "FindingNotificationRuleUser",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    routing: {
      baseName: "routing",
      type: "FindingNotificationRuleRouting",
      required: true,
    },
    rule: {
      baseName: "rule",
      type: "FindingNotificationRuleScope",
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
    return FindingNotificationRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
