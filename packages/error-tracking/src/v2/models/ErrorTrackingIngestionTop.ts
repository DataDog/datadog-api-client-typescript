import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ErrorTrackingIngestionTopValue } from "./ErrorTrackingIngestionTopValue";

/**
 * Top breakdown of where errors come from.
 */
export class ErrorTrackingIngestionTop {
  /**
   * Event field used for the breakdown.
   */
  "field": string;
  /**
   * Top values for the breakdown field.
   */
  "values": Array<ErrorTrackingIngestionTopValue>;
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
    field: {
      baseName: "field",
      type: "string",
      required: true,
    },
    values: {
      baseName: "values",
      type: "Array<ErrorTrackingIngestionTopValue>",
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
    return ErrorTrackingIngestionTop.attributeTypeMap;
  }

  public constructor() {}
}
