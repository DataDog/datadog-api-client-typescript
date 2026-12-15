import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMSdkConfigDynamicOptionSerializedType } from "./RUMSdkConfigDynamicOptionSerializedType";
import { RUMSdkConfigDynamicOptionStrategy } from "./RUMSdkConfigDynamicOptionStrategy";
import { RUMSdkConfigSerializedRegex } from "./RUMSdkConfigSerializedRegex";

/**
 * A dynamic configuration option that extracts a value at runtime using a specified strategy.
 */
export class RUMSdkConfigDynamicOption {
  /**
   * The element attribute to read. Used when `strategy` is `dom`.
   */
  "attribute"?: string;
  /**
   * A serialized regex used as an extractor in dynamic options.
   */
  "extractor"?: RUMSdkConfigSerializedRegex;
  /**
   * The `localStorage` key to read. Required when `strategy` is `localStorage`.
   */
  "key"?: string;
  /**
   * The cookie name to read. Required when `strategy` is `cookie`.
   */
  "name"?: string;
  /**
   * The JavaScript path used to extract the value. Required when `strategy` is `js`.
   */
  "path"?: string;
  /**
   * The type identifier for a dynamic option. Always `dynamic`.
   */
  "rcSerializedType": RUMSdkConfigDynamicOptionSerializedType;
  /**
   * The CSS selector to read from the page. Required when `strategy` is `dom`.
   */
  "selector"?: string;
  /**
   * The strategy used to extract the dynamic value.
   */
  "strategy": RUMSdkConfigDynamicOptionStrategy;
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
    attribute: {
      baseName: "attribute",
      type: "string",
    },
    extractor: {
      baseName: "extractor",
      type: "RUMSdkConfigSerializedRegex",
    },
    key: {
      baseName: "key",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    path: {
      baseName: "path",
      type: "string",
    },
    rcSerializedType: {
      baseName: "rc_serialized_type",
      type: "RUMSdkConfigDynamicOptionSerializedType",
      required: true,
    },
    selector: {
      baseName: "selector",
      type: "string",
    },
    strategy: {
      baseName: "strategy",
      type: "RUMSdkConfigDynamicOptionStrategy",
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
    return RUMSdkConfigDynamicOption.attributeTypeMap;
  }

  public constructor() {}
}
