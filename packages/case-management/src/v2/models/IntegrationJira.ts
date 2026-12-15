import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IntegrationJiraInboundCreation } from "./IntegrationJiraInboundCreation";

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
