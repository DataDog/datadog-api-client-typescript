import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Configuration for creating Datadog work items from incoming Jira issues using the project's pinned Jira integration template.
 */
export class IntegrationJiraInboundCreation {
  /**
   * Whether inbound Jira issue creation is enabled for this project.
   */
  "enabled"?: boolean;
  /**
   * Work item type identifier assigned to work items created from Jira issues.
   */
  "workTypeId"?: string;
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
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    workTypeId: {
      baseName: "work_type_id",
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
    return IntegrationJiraInboundCreation.attributeTypeMap;
  }

  public constructor() {}
}
