/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyValidationChannelType } from "./ConfigurationPolicyValidationChannelType";
import { OnCallNotificationRuleCategory } from "./OnCallNotificationRuleCategory";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The notification rule being created or updated, using the fields of the notification rules API.
 */
export class ConfigurationPolicyValidationNotificationRule {
  /**
   * Specifies the category a notification rule will apply to
   */
  "category": OnCallNotificationRuleCategory;
  /**
   * The channel type of the notification rule being validated.
   */
  "channelType": ConfigurationPolicyValidationChannelType;
  /**
   * Minutes before the notification is sent.
   */
  "delayMinutes": Int64;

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
    category: {
      baseName: "category",
      type: "OnCallNotificationRuleCategory",
      required: true,
    },
    channelType: {
      baseName: "channel_type",
      type: "ConfigurationPolicyValidationChannelType",
      required: true,
    },
    delayMinutes: {
      baseName: "delay_minutes",
      type: "number",
      required: true,
      format: "int64",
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
    return ConfigurationPolicyValidationNotificationRule.attributeTypeMap;
  }

  public constructor() {}
}
