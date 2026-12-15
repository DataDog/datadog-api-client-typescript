import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { CreateSavedFilterData } from "./CreateSavedFilterData";

/**
 * Request to create a saved filter.
 */
export class CreateSavedFilterRequest {
  /**
   * The saved filter to create.
   */
  "data": CreateSavedFilterData;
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
    data: {
      baseName: "data",
      type: "CreateSavedFilterData",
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
    return CreateSavedFilterRequest.attributeTypeMap;
  }

  public constructor() {}
}
