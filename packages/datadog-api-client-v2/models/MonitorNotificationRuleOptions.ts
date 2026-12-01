/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Additional options for the monitor notification rule.
 */
export class MonitorNotificationRuleOptions {
  /**
   * Whether notifications from this rule are threaded. When `true`, Datadog posts follow-up notifications
   * for the same monitor alert cycle as replies in a single thread. Supported chat integrations are Slack,
   * Microsoft Teams, and Google Chat. Threading is not supported on Datadog for Government sites
   * (US1-FED and US2-FED). Defaults to `false` (not threaded) when `rule_options` is omitted.
   * Cannot be `true` when `bundle_config` is set.
   */
  "isThreaded": boolean;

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
    isThreaded: {
      baseName: "is_threaded",
      type: "boolean",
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
    return MonitorNotificationRuleOptions.attributeTypeMap;
  }

  public constructor() {}
}
