import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Top value contributing to tracked or skipped errors.
 */
export class ErrorTrackingIngestionTopValue {
  /**
   * Number of errors matching this value.
   */
  "count": number;
  /**
   * Event search query that finds the errors matching this value on the source.
   */
  "query": string;
  /**
   * Value of the breakdown field.
   */
  "value": string;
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
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    value: {
      baseName: "value",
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
    return ErrorTrackingIngestionTopValue.attributeTypeMap;
  }

  public constructor() {}
}
