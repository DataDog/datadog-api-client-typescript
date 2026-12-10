/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingNotificationRuleRoutingMode } from "./FindingNotificationRuleRoutingMode";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Manual routing: notifications are sent to the configured targets.
 */
export class FindingNotificationRuleManualRouting {
  /**
   * The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding.
   */
  "mode": FindingNotificationRuleRoutingMode;
  /**
   * The targets to notify when the routing mode is `manual`. Target types include email addresses, Slack channels, and PagerDuty services. Targets that rely on an integration only receive notifications when it is set up. Case, incident, Jira, and Linear targets are not supported; to create tickets automatically, use `CreateSecurityFindingsAutomationTicketCreationRule`. Workflow targets are not allowed when the aggregation window is not `0`. Webhook targets are not available to organizations with HIPAA security restrictions enabled: the request returns 403. Datadog can lift the restriction on request. Required when the mode is `manual`, not allowed when the mode is `dynamic`.
   */
  "targets": Array<string>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    mode: {
      baseName: "mode",
      type: "FindingNotificationRuleRoutingMode",
      required: true,
    },
    targets: {
      baseName: "targets",
      type: "Array<string>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FindingNotificationRuleManualRouting.attributeTypeMap;
  }

  public constructor() {}
}
