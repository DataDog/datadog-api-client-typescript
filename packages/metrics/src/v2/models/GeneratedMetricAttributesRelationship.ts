import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { GeneratedMetricAttributesRelationshipData } from "./GeneratedMetricAttributesRelationshipData";
import { GeneratedMetricAttributesRelationshipLinks } from "./GeneratedMetricAttributesRelationshipLinks";

/**
 * Relationship to the attributes of a generated metric.
 */
export class GeneratedMetricAttributesRelationship {
  /**
   * Relationship data for the attributes of a generated metric.
   */
  "data"?: GeneratedMetricAttributesRelationshipData;
  /**
   * Links for the generated metric attributes relationship.
   */
  "links"?: GeneratedMetricAttributesRelationshipLinks;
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
    data: {
      baseName: "data",
      type: "GeneratedMetricAttributesRelationshipData",
    },
    links: {
      baseName: "links",
      type: "GeneratedMetricAttributesRelationshipLinks",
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
    return GeneratedMetricAttributesRelationship.attributeTypeMap;
  }

  public constructor() {}
}
