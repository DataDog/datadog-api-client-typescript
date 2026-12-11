import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The component that the BOM describes.
 */
export class SBOMMetadataComponent {
  /**
   * An identifier that can be used to reference the component elsewhere in the BOM. It is built as `<asset_type>|<asset_name>`.
   */
  "bomRef"?: string;
  /**
   * The name of the component. This will often be a shortened, single name of the component.
   */
  "name"?: string;
  /**
   * Specifies the type of the component.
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
    bomRef: {
      baseName: "bom-ref",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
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
    return SBOMMetadataComponent.attributeTypeMap;
  }

  public constructor() {}
}
