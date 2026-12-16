/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyChannel } from "./ConfigurationPolicyChannel";
import { ConfigurationPolicyUrgency } from "./ConfigurationPolicyUrgency";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The notification requirement. A responder satisfies it with at least one notification rule for `urgency` that uses `channel` and notifies within `max_delay_minutes`.
 */
export class ConfigurationPolicyScope {
  /**
   * The notification channel a responder must use to satisfy the configuration policy. `any` accepts every channel.
   */
  "channel": ConfigurationPolicyChannel;
  /**
   * The maximum delay, in minutes, before the responder is notified. `0` requires an immediate notification.
   */
  "maxDelayMinutes": Int64;
  /**
   * The page urgency the configuration policy applies to.
   */
  "urgency": ConfigurationPolicyUrgency;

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
    channel: {
      baseName: "channel",
      type: "ConfigurationPolicyChannel",
      required: true,
    },
    maxDelayMinutes: {
      baseName: "max_delay_minutes",
      type: "number",
      required: true,
      format: "int64",
    },
    urgency: {
      baseName: "urgency",
      type: "ConfigurationPolicyUrgency",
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
    return ConfigurationPolicyScope.attributeTypeMap;
  }

  public constructor() {}
}
