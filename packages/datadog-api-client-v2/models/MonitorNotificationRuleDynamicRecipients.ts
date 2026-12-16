/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MonitorNotificationRuleDynamicRecipientsChannelType } from "./MonitorNotificationRuleDynamicRecipientsChannelType";
import { MonitorNotificationRuleDynamicRecipientsType } from "./MonitorNotificationRuleDynamicRecipientsType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Use dynamic recipients to route notifications to the owners of the team or service
 * tagged on the monitor alert, instead of a fixed list of recipients.
 * Cannot be used with `recipients` or `conditional_recipients`, or with an enabled `bundle_config`.
 */
export class MonitorNotificationRuleDynamicRecipients {
  /**
   * The notification channel types to route to. When omitted, notifications are routed to all channel types,
   * including channel types set up later, and the response lists every channel type.
   * Each channel type added to a rule must already be set up for the organization.
   */
  "channelTypes"?: Array<MonitorNotificationRuleDynamicRecipientsChannelType>;
  /**
   * A list of recipients to notify. Uses the same format as the monitor `message` field. Must not start with an '@'. Cannot be used with `conditional_recipients` or `dynamic_recipients`.
   */
  "fallbackRecipients": Array<string>;
  /**
   * How owners are resolved: `team` routes to the teams in the alert's `team` tag,
   * and `service` routes to the owners of the service in the alert's `service` tag.
   */
  "type": MonitorNotificationRuleDynamicRecipientsType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    channelTypes: {
      baseName: "channel_types",
      type: "Array<MonitorNotificationRuleDynamicRecipientsChannelType>",
    },
    fallbackRecipients: {
      baseName: "fallback_recipients",
      type: "Array<string>",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MonitorNotificationRuleDynamicRecipientsType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return MonitorNotificationRuleDynamicRecipients.attributeTypeMap;
  }

  public constructor() {}
}
