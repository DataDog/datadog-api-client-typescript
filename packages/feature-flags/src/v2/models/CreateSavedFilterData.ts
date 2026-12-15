import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { CreateSavedFilterAttributes } from "./CreateSavedFilterAttributes";
import { SavedFilterDataType } from "./SavedFilterDataType";

/**
 * The saved filter to create.
 */
export class CreateSavedFilterData {
  /**
   * The fields of the saved filter to create.
   */
  "attributes": CreateSavedFilterAttributes;
  /**
   * The saved filter resource type.
   */
  "type": SavedFilterDataType;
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
    attributes: {
      baseName: "attributes",
      type: "CreateSavedFilterAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SavedFilterDataType",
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
    return CreateSavedFilterData.attributeTypeMap;
  }

  public constructor() {}
}
