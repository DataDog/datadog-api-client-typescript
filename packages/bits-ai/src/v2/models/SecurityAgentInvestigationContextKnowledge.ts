import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * An entry of the organization's context knowledge.
 */
export class SecurityAgentInvestigationContextKnowledge {
  /**
   * The context knowledge.
   */
  "content": string;
  /**
   * How the entry applied to this investigation.
   */
  "explanation"?: string;
  /**
   * ID of the context knowledge entry.
   */
  "id": string;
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
    content: {
      baseName: "content",
      type: "string",
      required: true,
    },
    explanation: {
      baseName: "explanation",
      type: "string",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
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
    return SecurityAgentInvestigationContextKnowledge.attributeTypeMap;
  }

  public constructor() {}
}
