import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * An entity that a step looked at.
 */
export class SecurityAgentInvestigationStepEntity {
  /**
   * ID of the entity.
   */
  "id"?: string;
  /**
   * Name of the entity.
   */
  "name"?: string;
  /**
   * Type of the entity, such as a user, a host, or a process.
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
    id: {
      baseName: "id",
      type: "string",
    },
    name: {
      baseName: "name",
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
    return SecurityAgentInvestigationStepEntity.attributeTypeMap;
  }

  public constructor() {}
}
