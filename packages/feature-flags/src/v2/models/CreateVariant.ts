import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Attributes for creating a variant.
 */
export class CreateVariant {
  /**
   * The unique key of the variant.
   */
  "key": string;
  /**
   * The name of the variant.
   */
  "name": string;
  /**
   * The variant value. For a STRING flag, an explicit empty string is valid.
   * Omitting the value or sending null returns 400.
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
    key: {
      baseName: "key",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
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
    return CreateVariant.attributeTypeMap;
  }

  public constructor() {}
}
