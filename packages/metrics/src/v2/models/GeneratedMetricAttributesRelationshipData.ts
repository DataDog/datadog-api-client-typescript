import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { GeneratedMetricAttributesType } from "./GeneratedMetricAttributesType";

/**
 * Relationship data for the attributes of a generated metric.
 */
export class GeneratedMetricAttributesRelationshipData {
  /**
   * The metric name for this resource.
   */
  "id"?: string;
  /**
   * The generated metric attributes resource type.
   */
  "type"?: GeneratedMetricAttributesType;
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
    id: {
      baseName: "id",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "GeneratedMetricAttributesType",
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
    return GeneratedMetricAttributesRelationshipData.attributeTypeMap;
  }

  public constructor() {}
}
