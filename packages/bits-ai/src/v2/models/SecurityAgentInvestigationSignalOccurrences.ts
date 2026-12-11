import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Signals the same detection rule generated in the 30 days up to the investigation, including this one.
 * Absent when the count is unavailable.
 */
export class SecurityAgentInvestigationSignalOccurrences {
  /**
   * Number of signals.
   */
  "count": number;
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
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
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
    return SecurityAgentInvestigationSignalOccurrences.attributeTypeMap;
  }

  public constructor() {}
}
