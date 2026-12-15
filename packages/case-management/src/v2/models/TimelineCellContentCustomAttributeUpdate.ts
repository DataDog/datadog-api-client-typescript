import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The content of a `CUSTOM_ATTRIBUTE_UPDATED` timeline cell.
 */
export class TimelineCellContentCustomAttributeUpdate {
  /**
   * The value of the custom attribute after the change.
   */
  "current"?: any;
  /**
   * The display name of the custom attribute that changed.
   */
  "displayName": string;
  /**
   * Whether the custom attribute holds multiple values.
   */
  "isMulti"?: boolean;
  /**
   * The value of the custom attribute before the change.
   */
  "previous"?: any;
  /**
   * The type of the custom attribute, for example `TEXT`, `NUMBER`, `SELECT`, `USER`, `URL` or `DATE`.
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
    current: {
      baseName: "current",
      type: "any",
    },
    displayName: {
      baseName: "display_name",
      type: "string",
      required: true,
    },
    isMulti: {
      baseName: "is_multi",
      type: "boolean",
    },
    previous: {
      baseName: "previous",
      type: "any",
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
    return TimelineCellContentCustomAttributeUpdate.attributeTypeMap;
  }

  public constructor() {}
}
