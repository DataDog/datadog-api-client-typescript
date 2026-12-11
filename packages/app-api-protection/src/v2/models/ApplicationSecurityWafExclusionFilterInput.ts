import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * A request input, identified by its WAF address and an optional key path.
 */
export class ApplicationSecurityWafExclusionFilterInput {
  /**
   * The WAF address of the request input.
   */
  "address": string;
  /**
   * The path to a specific value inside the input.
   */
  "keyPath"?: Array<string>;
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
    address: {
      baseName: "address",
      type: "string",
      required: true,
    },
    keyPath: {
      baseName: "key_path",
      type: "Array<string>",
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
    return ApplicationSecurityWafExclusionFilterInput.attributeTypeMap;
  }

  public constructor() {}
}
