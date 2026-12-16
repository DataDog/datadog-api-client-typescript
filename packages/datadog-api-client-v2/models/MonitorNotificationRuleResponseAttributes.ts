/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MonitorNotificationRuleBundleConfig } from "./MonitorNotificationRuleBundleConfig";
import { MonitorNotificationRuleConditionalRecipients } from "./MonitorNotificationRuleConditionalRecipients";
import { MonitorNotificationRuleDynamicRecipients } from "./MonitorNotificationRuleDynamicRecipients";
import { MonitorNotificationRuleFilter } from "./MonitorNotificationRuleFilter";
import { MonitorNotificationRuleOptions } from "./MonitorNotificationRuleOptions";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of the monitor notification rule.
 */
export class MonitorNotificationRuleResponseAttributes {
  /**
   * Use bundle config to enable alert bundling to reduce monitor signal noises. **Note**: This feature is in preview and is subject to change.
   * If you have any feedback, contact [Datadog support](https://docs.datadoghq.com/help/).
   */
  "bundleConfig"?: MonitorNotificationRuleBundleConfig;
  /**
   * Use conditional recipients to define different recipients for different situations. Cannot be used with `recipients` or `dynamic_recipients`.
   */
  "conditionalRecipients"?: MonitorNotificationRuleConditionalRecipients;
  /**
   * Creation time of the monitor notification rule.
   */
  "created"?: Date;
  /**
   * Use dynamic recipients to route notifications to the owners of the team or service
   * tagged on the monitor alert, instead of a fixed list of recipients.
   * Cannot be used with `recipients` or `conditional_recipients`, or with an enabled `bundle_config`.
   */
  "dynamicRecipients"?: MonitorNotificationRuleDynamicRecipients;
  /**
   * Specifies the matching criteria for monitor notifications.
   */
  "filter"?: MonitorNotificationRuleFilter;
  /**
   * Time the monitor notification rule was last modified.
   */
  "modified"?: Date;
  /**
   * The name of the monitor notification rule.
   */
  "name"?: string;
  /**
   * A list of recipients to notify. Uses the same format as the monitor `message` field. Must not start with an '@'. Cannot be used with `conditional_recipients` or `dynamic_recipients`.
   */
  "recipients"?: Array<string>;
  /**
   * Additional options for the monitor notification rule.
   */
  "ruleOptions"?: MonitorNotificationRuleOptions;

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
    bundleConfig: {
      baseName: "bundle_config",
      type: "MonitorNotificationRuleBundleConfig",
    },
    conditionalRecipients: {
      baseName: "conditional_recipients",
      type: "MonitorNotificationRuleConditionalRecipients",
    },
    created: {
      baseName: "created",
      type: "Date",
      format: "date-time",
    },
    dynamicRecipients: {
      baseName: "dynamic_recipients",
      type: "MonitorNotificationRuleDynamicRecipients",
    },
    filter: {
      baseName: "filter",
      type: "MonitorNotificationRuleFilter",
    },
    modified: {
      baseName: "modified",
      type: "Date",
      format: "date-time",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    recipients: {
      baseName: "recipients",
      type: "Array<string>",
    },
    ruleOptions: {
      baseName: "rule_options",
      type: "MonitorNotificationRuleOptions",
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
    return MonitorNotificationRuleResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
