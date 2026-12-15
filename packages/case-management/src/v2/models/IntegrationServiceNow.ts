import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * ServiceNow integration settings.
 */
export class IntegrationServiceNow {
  /**
   * Identifier of the ServiceNow integration template pinned to this project as its default destination. Set to an empty string on update to clear the pin.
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
    return IntegrationServiceNow.attributeTypeMap;
  }

  public constructor() {}
}
