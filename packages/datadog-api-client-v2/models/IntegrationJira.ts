/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IntegrationJiraInboundCreation } from "./IntegrationJiraInboundCreation";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Jira integration settings.
 */
export class IntegrationJira {
  /**
   * Configuration for creating Datadog work items from incoming Jira issues using the project's pinned Jira integration template.
   */
  "inboundCreation"?: IntegrationJiraInboundCreation;
  /**
   * Identifier of the Jira integration template pinned to this project as its default destination. Set to an empty string on update to clear the pin.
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
    inboundCreation: {
      baseName: "inbound_creation",
      type: "IntegrationJiraInboundCreation",
    },
    templateId: {
      baseName: "template_id",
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
    return IntegrationJira.attributeTypeMap;
  }

  public constructor() {}
}
