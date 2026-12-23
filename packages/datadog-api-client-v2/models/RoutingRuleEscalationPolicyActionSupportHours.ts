/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TimeRestriction } from "./TimeRestriction";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Support hours during which this routing action can execute its escalation policy. Outside these windows, policy execution is held until the next window unless a user releases it earlier. Other routing actions can run immediately. The policy is not skipped in favor of a later rule. Windows use local days and times in `time_zone`, not UTC. This is mutually exclusive with the top-level `time_restriction` field on the routing rule.
 */
export class RoutingRuleEscalationPolicyActionSupportHours {
  /**
   * The list of support hours time windows.
   */
  "restrictions"?: Array<TimeRestriction>;
  /**
   * The IANA time zone in which the support-hours days and times are expressed, for example `America/New_York`. Convert the timestamp to this zone before comparing it with a window.
   */
  "timeZone": string;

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
    restrictions: {
      baseName: "restrictions",
      type: "Array<TimeRestriction>",
    },
    timeZone: {
      baseName: "time_zone",
      type: "string",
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
    return RoutingRuleEscalationPolicyActionSupportHours.attributeTypeMap;
  }

  public constructor() {}
}
