/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TicketCreationTarget } from "./TicketCreationTarget";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The action to take when the ticket creation rule matches a finding. The action needs a `project_id`, an `integration_template_id`, or both.
 */
export class TicketCreationRuleActionResponse {
  /**
   * The UUID of the default assignee for created tickets.
   */
  "assigneeId"?: string;
  /**
   * The reason the rule was automatically disabled by the system due to a ticketing integration error.
   */
  "autoDisabledReason"?: string;
  /**
   * Target-specific fields of the ticket to create.
   *
   * For `target: jira`, the custom fields of the Jira issue. For the list of available fields, see [Jira documentation](https://developer.atlassian.com/cloud/jira/platform/rest/v2/api-group-issues/#api-rest-api-2-issue-createmeta-projectidorkey-issuetypes-issuetypeid-get).
   *
   * For `target: linear`, the optional keys `linear_project_id` (string, the identifier of the Linear project the issue is created in) and `linear_label_ids` (array of strings, the identifiers of the Linear labels applied to the issue).
   *
   * For `target: servicenow`, must be empty.
   */
  "fields"?: any;
  /**
   * The UUID of the integration template used to create the tickets: a Jira template for `target: jira`, a Linear template for `target: linear`, or a ServiceNow template for `target: servicenow`. Not supported for `target: case_management`. To set up integration templates, see [Third-party tickets](https://docs.datadoghq.com/incident_response/work_management/notifications_integrations/#third-party-tickets). Required when `project_id` is not set. Datadog checks the template when the rule creates tickets, not when the rule is saved: if the template doesn't exist, was deleted, is for another integration, or isn't a case template, Datadog disables the rule and sets `auto_disabled_reason`.
   */
  "integrationTemplateId"?: string;
  /**
   * The maximum number of tickets the rule may create per day. If exceeded, one final ticket will be created, explaining the limit was hit and link back to the responsible rule.
   */
  "maxTicketsPerDay": Int64;
  /**
   * The UUID of the Datadog Work Management project in which the cases are created. Without `integration_template_id`, Jira, Linear, and ServiceNow tickets are created from the project's default integration template for `target`, so the project must have one. To set a project's default integration template, see [Third-party tickets](https://docs.datadoghq.com/incident_response/work_management/notifications_integrations/#third-party-tickets). Required when `integration_template_id` is not set or `target` is `case_management`. If not set, the cases are created in the Security Findings project (`SECFIND`), which Datadog creates on first use. If the project doesn't exist or has no default integration template for `target`, Datadog disables the rule and sets `auto_disabled_reason`.
   */
  "projectId"?: string;
  /**
   * The ticketing system to create tickets in. `case_management` is Datadog Work Management, formerly called Case Management. `linear` is not available on the Government sites (US1-FED and US2-FED).
   */
  "target": TicketCreationTarget;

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
    assigneeId: {
      baseName: "assignee_id",
      type: "string",
      format: "uuid",
    },
    autoDisabledReason: {
      baseName: "auto_disabled_reason",
      type: "string",
    },
    fields: {
      baseName: "fields",
      type: "any",
    },
    integrationTemplateId: {
      baseName: "integration_template_id",
      type: "string",
      format: "uuid",
    },
    maxTicketsPerDay: {
      baseName: "max_tickets_per_day",
      type: "number",
      required: true,
      format: "int64",
    },
    projectId: {
      baseName: "project_id",
      type: "string",
      format: "uuid",
    },
    target: {
      baseName: "target",
      type: "TicketCreationTarget",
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
    return TicketCreationRuleActionResponse.attributeTypeMap;
  }

  public constructor() {}
}
