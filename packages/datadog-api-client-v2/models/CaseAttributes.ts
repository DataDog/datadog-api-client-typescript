/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CaseInsight } from "./CaseInsight";
import { CasePriority } from "./CasePriority";
import { CaseStatus } from "./CaseStatus";
import { CaseStatusGroup } from "./CaseStatusGroup";
import { CaseType } from "./CaseType";
import { CustomAttributeValue } from "./CustomAttributeValue";
import { JiraIssue } from "./JiraIssue";
import { LinearIssue } from "./LinearIssue";
import { ServiceNowTicket } from "./ServiceNowTicket";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Work item resource attributes
 */
export class CaseAttributes {
  /**
   * Timestamp of when the work item was archived
   */
  "archivedAt"?: Date;
  /**
   * Identifier of the agent assigned to the work item. Omitted when no agent is assigned.
   */
  "assignedAgentId"?: string;
  /**
   * Key-value pairs of work item attributes. Each key maps to an array of string values, used for flexible metadata such as labels or tags.
   */
  "attributes"?: { [key: string]: Array<string> };
  /**
   * Timestamp of when the work item was closed
   */
  "closedAt"?: Date;
  /**
   * Timestamp of when the work item was created
   */
  "createdAt"?: Date;
  /**
   * How the work item was created, for example `MANUAL` or `MCP_DATADOG`.
   */
  "creationSource"?: string;
  /**
   * Work item custom attributes
   */
  "customAttributes"?: { [key: string]: CustomAttributeValue };
  /**
   * Description
   */
  "description"?: string;
  /**
   * Due date of the work item in `YYYY-MM-DD` format. Omitted when no due date is set.
   */
  "dueDate"?: string;
  /**
   * Identifier of the incident linked to the work item. Omitted when no incident is linked.
   */
  "incidentId"?: string;
  /**
   * Insights attached to the work item.
   */
  "insights"?: Array<CaseInsight>;
  /**
   * Jira issue attached to work item
   */
  "jiraIssue"?: JiraIssue;
  /**
   * Key
   */
  "key"?: string;
  /**
   * Linear issue attached to work item.
   */
  "linearIssue"?: LinearIssue;
  /**
   * Merge status of the work item, for example `NOT_MERGED`.
   */
  "mergeStatus"?: string;
  /**
   * Timestamp of when the work item was last modified
   */
  "modifiedAt"?: Date;
  /**
   * Work item priority
   */
  "priority"?: CasePriority;
  /**
   * Deprecated numeric identifier of the work item, as a string.
   */
  "publicId"?: string;
  /**
   * Reason a security work item was resolved. Only returned for security work items that have a resolution reason.
   */
  "securityResolvedReason"?: string;
  /**
   * ServiceNow ticket attached to work item
   */
  "serviceNowTicket"?: ServiceNowTicket;
  /**
   * ServiceNow ticket attached to work item
   */
  "servicenowTicket"?: ServiceNowTicket;
  /**
   * Deprecated way of representing the work item status, which only supports OPEN, IN_PROGRESS, and CLOSED statuses. Use `status_name` instead.
   */
  "status"?: CaseStatus;
  /**
   * Status group of the work item.
   */
  "statusGroup"?: CaseStatusGroup;
  /**
   * Status of the work item. Must be one of the existing statuses for the work item's type.
   */
  "statusName"?: string;
  /**
   * Title
   */
  "title"?: string;
  /**
   * Work item type
   */
  "type"?: CaseType;
  /**
   * Work item type UUID
   */
  "typeId"?: string;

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
    archivedAt: {
      baseName: "archived_at",
      type: "Date",
      format: "date-time",
    },
    assignedAgentId: {
      baseName: "assigned_agent_id",
      type: "string",
    },
    attributes: {
      baseName: "attributes",
      type: "{ [key: string]: Array<string>; }",
    },
    closedAt: {
      baseName: "closed_at",
      type: "Date",
      format: "date-time",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    creationSource: {
      baseName: "creation_source",
      type: "string",
    },
    customAttributes: {
      baseName: "custom_attributes",
      type: "{ [key: string]: CustomAttributeValue; }",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    dueDate: {
      baseName: "due_date",
      type: "string",
    },
    incidentId: {
      baseName: "incident_id",
      type: "string",
    },
    insights: {
      baseName: "insights",
      type: "Array<CaseInsight>",
    },
    jiraIssue: {
      baseName: "jira_issue",
      type: "JiraIssue",
    },
    key: {
      baseName: "key",
      type: "string",
    },
    linearIssue: {
      baseName: "linear_issue",
      type: "LinearIssue",
    },
    mergeStatus: {
      baseName: "merge_status",
      type: "string",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      format: "date-time",
    },
    priority: {
      baseName: "priority",
      type: "CasePriority",
    },
    publicId: {
      baseName: "public_id",
      type: "string",
    },
    securityResolvedReason: {
      baseName: "security_resolved_reason",
      type: "string",
    },
    serviceNowTicket: {
      baseName: "service_now_ticket",
      type: "ServiceNowTicket",
    },
    servicenowTicket: {
      baseName: "servicenow_ticket",
      type: "ServiceNowTicket",
    },
    status: {
      baseName: "status",
      type: "CaseStatus",
    },
    statusGroup: {
      baseName: "status_group",
      type: "CaseStatusGroup",
    },
    statusName: {
      baseName: "status_name",
      type: "string",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "CaseType",
    },
    typeId: {
      baseName: "type_id",
      type: "string",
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
    return CaseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
