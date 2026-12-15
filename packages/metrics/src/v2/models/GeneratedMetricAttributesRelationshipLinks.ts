import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Links for the generated metric attributes relationship.
 */
export class GeneratedMetricAttributesRelationshipLinks {
  /**
   * Link to list generated metrics together with their attributes.
   */
  "related"?: string;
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
    related: {
      baseName: "related",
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
    return GeneratedMetricAttributesRelationshipLinks.attributeTypeMap;
  }

  public constructor() {}
}
