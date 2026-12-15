import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * A change to one field of a work item.
 */
export class TimelineCellContentAttributeChange {
  /**
   * The value of the field after the change.
   */
  "current"?: any;
  /**
   * The name of the field that changed.
   */
  "field"?: string;
  /**
   * The value of the field before the change.
   */
  "previous"?: any;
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
    current: {
      baseName: "current",
      type: "any",
    },
    field: {
      baseName: "field",
      type: "string",
    },
    previous: {
      baseName: "previous",
      type: "any",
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
    return TimelineCellContentAttributeChange.attributeTypeMap;
  }

  public constructor() {}
}
