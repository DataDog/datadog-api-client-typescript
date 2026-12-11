/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The content of a `CASE_CREATED` timeline cell, with the initial fields of the work item.
 */
export class TimelineCellContentCaseCreated {
  /**
   * The UUID of the user the work item was assigned to at creation.
   */
  "assignee"?: string;
  /**
   * Key-value pairs of work item attributes. Each key maps to an array of string values, used for flexible metadata such as labels or tags.
   */
  "attributes"?: { [key: string]: Array<string> };
  /**
   * The key of the work item.
   */
  "caseKey": string;
  /**
   * The ID of the investigation notebook linked at creation.
   */
  "notebookId"?: Int64;
  /**
   * The priority of the work item at creation.
   */
  "priority"?: string;
  /**
   * The ID of the work item this one was split from.
   */
  "splitFromCaseId"?: string;
  /**
   * The reason the work item was split from another.
   */
  "splitReason"?: string;
  /**
   * The status of the work item at creation.
   */
  "statusName"?: string;
  /**
   * The title of the work item at creation.
   */
  "title"?: string;
  /**
   * The work item type at creation.
   */
  "type"?: string;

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
    assignee: {
      baseName: "assignee",
      type: "string",
    },
    attributes: {
      baseName: "attributes",
      type: "{ [key: string]: Array<string>; }",
    },
    caseKey: {
      baseName: "case_key",
      type: "string",
      required: true,
    },
    notebookId: {
      baseName: "notebook_id",
      type: "number",
      format: "int64",
    },
    priority: {
      baseName: "priority",
      type: "string",
    },
    splitFromCaseId: {
      baseName: "split_from_case_id",
      type: "string",
    },
    splitReason: {
      baseName: "split_reason",
      type: "string",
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
    return TimelineCellContentCaseCreated.attributeTypeMap;
  }

  public constructor() {}
}
