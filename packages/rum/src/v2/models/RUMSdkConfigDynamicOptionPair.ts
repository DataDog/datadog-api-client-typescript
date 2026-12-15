import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMSdkConfigDynamicOption } from "./RUMSdkConfigDynamicOption";

/**
 * A key-value pair where the value is a dynamic configuration option.
 */
export class RUMSdkConfigDynamicOptionPair {
  /**
   * The key name for this dynamic configuration pair.
   */
  "key": string;
  /**
   * A dynamic configuration option that extracts a value at runtime using a specified strategy.
   */
  "value": RUMSdkConfigDynamicOption;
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
    value: {
      baseName: "value",
      type: "RUMSdkConfigDynamicOption",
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
    return RUMSdkConfigDynamicOptionPair.attributeTypeMap;
  }

  public constructor() {}
}
