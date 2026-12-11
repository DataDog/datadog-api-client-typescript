/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SyntheticsTestOptionsMonitorOptionsNotificationPresetName } from "./SyntheticsTestOptionsMonitorOptionsNotificationPresetName";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Object containing the options for a Synthetic test as a monitor
 * (for example, renotification).
 */
export class SyntheticsTestOptionsMonitorOptions {
  /**
   * Message to include in the escalation notification.
   */
  "escalationMessage"?: string;
  /**
   * The name of the preset for the notification for the monitor.
   */
  "notificationPresetName"?: SyntheticsTestOptionsMonitorOptionsNotificationPresetName;
  /**
   * Minimum wait in minutes from the last notification. The monitor can re-notify only if its current
   * status allows it.
   * If the stored value is `0` or the field is absent from the stored configuration, the monitor does not
   * re-notify.
   */
  "renotifyInterval"?: Int64;
  /**
   * Maximum number of re-notifications for the monitor’s current status, at the configured
   * `renotify_interval`. If this field is `0` or absent in the saved configuration, there is no cap.
   * Re-notification requires a positive `renotify_interval`.
   */
  "renotifyOccurrences"?: Int64;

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
    escalationMessage: {
      baseName: "escalation_message",
      type: "string",
    },
    notificationPresetName: {
      baseName: "notification_preset_name",
      type: "SyntheticsTestOptionsMonitorOptionsNotificationPresetName",
    },
    renotifyInterval: {
      baseName: "renotify_interval",
      type: "number",
      format: "int64",
    },
    renotifyOccurrences: {
      baseName: "renotify_occurrences",
      type: "number",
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
    return SyntheticsTestOptionsMonitorOptions.attributeTypeMap;
  }

  public constructor() {}
}
