/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingNotificationRuleAggregation } from "./FindingNotificationRuleAggregation";
import { FindingNotificationRuleRouting } from "./FindingNotificationRuleRouting";
import { FindingNotificationRuleScope } from "./FindingNotificationRuleScope";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The attributes of the notification rule update request. The update replaces all the attributes of the rule, so all of them are required.
 */
export class UpdateFindingNotificationRuleAttributes {
  /**
   * How the rule groups notifications. When the window is not `0`, all new findings within the window are sent as one notification.
   */
  "aggregation": FindingNotificationRuleAggregation;
  /**
   * Whether the notification rule is enabled. When `false`, the rule doesn't generate notifications.
   */
  "enabled": boolean;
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
    enabled: {
      baseName: "enabled",
      type: "boolean",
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
    return UpdateFindingNotificationRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
