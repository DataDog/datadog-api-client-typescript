/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CasePriority } from "./CasePriority";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of the ServiceNow ticket to create.
 */
export class CreateServiceNowTicketRequestDataAttributes {
  /**
   * Unique identifier of the Datadog user assigned to the case backing the ServiceNow ticket.
   */
  "assigneeId"?: string;
  /**
   * Description of the ServiceNow ticket. If not provided, the description will be automatically generated.
   */
  "description"?: string;
  /**
   * Due date of the case backing the ServiceNow ticket, in `YYYY-MM-DD` format. If not provided, the earliest due date of the findings is used, and the case has no due date when none of the findings has one.
   */
  "dueDate"?: string;
  /**
   * Work item priority
   */
  "priority"?: CasePriority;
  /**
   * Title of the ServiceNow ticket. If not provided, the title will be automatically generated.
   */
  "title"?: string;
  /**
   * Unique identifier of the Work Management work item type of the case backing the ServiceNow ticket. If not provided, the work item type is Security case type (`00000000-0000-0000-0000-000000000003`).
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
    assigneeId: {
      baseName: "assignee_id",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    dueDate: {
      baseName: "due_date",
      type: "string",
    },
    priority: {
      baseName: "priority",
      type: "CasePriority",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    typeId: {
      baseName: "type_id",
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
    return CreateServiceNowTicketRequestDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
