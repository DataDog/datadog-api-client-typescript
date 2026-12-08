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
   * Work item custom attributes
   */
  "customAttributes"?: { [key: string]: CustomAttributeValue };
  /**
   * Description
   */
  "description"?: string;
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
   * Timestamp of when the work item was last modified
   */
  "modifiedAt"?: Date;
  /**
   * Work item priority
   */
  "priority"?: CasePriority;
  /**
   * ServiceNow ticket attached to work item
   */
  "serviceNowTicket"?: ServiceNowTicket;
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
    customAttributes: {
      baseName: "custom_attributes",
      type: "{ [key: string]: CustomAttributeValue; }",
    },
    description: {
      baseName: "description",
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
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      format: "date-time",
    },
    priority: {
      baseName: "priority",
      type: "CasePriority",
    },
    serviceNowTicket: {
      baseName: "service_now_ticket",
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
