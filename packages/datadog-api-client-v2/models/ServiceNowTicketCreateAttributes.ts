/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * ServiceNow ticket creation attributes. Either set `template_id`, or set `instance_name`.
 */
export class ServiceNowTicketCreateAttributes {
  /**
   * ServiceNow assignment group. Ignored when `template_id` is set.
   */
  "assignmentGroup"?: string;
  /**
   * ServiceNow instance name. Required unless `template_id` is set. Ignored when `template_id` is set.
   */
  "instanceName"?: string;
  /**
   * ID of the ServiceNow integration template to create the ticket from. The template supplies the instance, the assignment group, and the impact and urgency mapped from the case priority. It must be a ServiceNow template for cases, and the work item must be a case that doesn't already sync with another ticket.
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
    assignmentGroup: {
      baseName: "assignment_group",
      type: "string",
    },
    instanceName: {
      baseName: "instance_name",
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
    return ServiceNowTicketCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
