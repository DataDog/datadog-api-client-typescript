import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMExclusionFilterCreateData } from "./RUMExclusionFilterCreateData";

/**
 * The exclusion filter body to create.
 */
export class RUMExclusionFilterCreateRequest {
  /**
   * The new exclusion filter properties to create.
   */
  "data": RUMExclusionFilterCreateData;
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
      type: "RUMExclusionFilterCreateData",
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
    return RUMExclusionFilterCreateRequest.attributeTypeMap;
  }

  public constructor() {}
}
