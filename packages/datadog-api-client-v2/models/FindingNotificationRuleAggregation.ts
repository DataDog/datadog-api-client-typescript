/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * How the rule groups notifications. When the window is not `0`, all new findings within the window are sent as one notification.
 */
export class FindingNotificationRuleAggregation {
  /**
   * The time window in milliseconds during which new findings are grouped into one notification. `0` sends one notification per new finding. Any other value must be between `1800000` (30 minutes) and `1209600000` (14 days), both bounds included; values between `1` and `1799999` are not supported. Must be `0` when the routing mode is `dynamic`.
   */
  "window": Int64;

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
    window: {
      baseName: "window",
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
    return FindingNotificationRuleAggregation.attributeTypeMap;
  }

  public constructor() {}
}
