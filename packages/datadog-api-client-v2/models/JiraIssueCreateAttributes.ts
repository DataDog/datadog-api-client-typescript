/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Jira issue creation attributes. Either set `template_id`, or set `jira_account_id`, `project_id`, and `issue_type_id`.
 */
export class JiraIssueCreateAttributes {
  /**
   * Additional Jira fields. When `template_id` is set, these fields override the fields the template fills in.
   */
  "fields"?: { [key: string]: any };
  /**
   * Jira issue type ID. Required unless `template_id` is set. Ignored when `template_id` is set.
   */
  "issueTypeId"?: string;
  /**
   * Jira account ID. Required unless `template_id` is set. Ignored when `template_id` is set.
   */
  "jiraAccountId"?: string;
  /**
   * Jira project ID. Required unless `template_id` is set. Ignored when `template_id` is set.
   */
  "projectId"?: string;
  /**
   * ID of the Jira integration template to create the issue from. The template supplies the Jira account, project, issue type, and fields. It must be a Jira template for cases, and the work item must be a case that doesn't already sync with another ticket.
   */
  "templateId"?: string;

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
    fields: {
      baseName: "fields",
      type: "{ [key: string]: any; }",
    },
    issueTypeId: {
      baseName: "issue_type_id",
      type: "string",
    },
    jiraAccountId: {
      baseName: "jira_account_id",
      type: "string",
    },
    projectId: {
      baseName: "project_id",
      type: "string",
    },
    templateId: {
      baseName: "template_id",
      type: "string",
      format: "uuid",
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
    return JiraIssueCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
