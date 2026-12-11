import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Attributes for updating a variant.
 */
export class UpdateVariantAttributes {
  /**
   * The display name of the variant.
   */
  "name"?: string;
  /**
   * The new variant value. On an individual variant update, omitting the value or sending
   * an empty string keeps the current value.
   */
  "value"?: string;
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
    name: {
      baseName: "name",
      type: "string",
    },
    value: {
      baseName: "value",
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
    return UpdateVariantAttributes.attributeTypeMap;
  }

  public constructor() {}
}
