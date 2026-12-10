/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingNotificationRuleRoutingMode } from "./FindingNotificationRuleRoutingMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Dynamic routing: notifications are sent to the Slack or Microsoft Teams channel of the team attached to the finding through its `team` tag; the team's other targets are not used. When the finding has no single `team` tag, or the team has no such channel, the fallback target is notified instead. See [Dynamic routing](https://docs.datadoghq.com/security/notifications/rules/#dynamic-routing) for how teams configure their channels. The aggregation window must be `0` with dynamic routing.
 */
export class FindingNotificationRuleDynamicRouting {
  /**
   * The target notified when the finding cannot be routed to a team. It accepts the same target types as `targets`. Case, incident, Jira, and Linear targets are not supported. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request.
   */
  "fallback": string;
  /**
   * The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding.
   */
  "mode": FindingNotificationRuleRoutingMode;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    fallback: {
      baseName: "fallback",
      type: "string",
      required: true,
    },
    mode: {
      baseName: "mode",
      type: "FindingNotificationRuleRoutingMode",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FindingNotificationRuleDynamicRouting.attributeTypeMap;
  }

  public constructor() {}
}
