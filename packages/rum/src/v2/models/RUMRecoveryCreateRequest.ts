import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMRecoveryCreateData } from "./RUMRecoveryCreateData";

/**
 * JSON:API document.
 */
export class RUMRecoveryCreateRequest {
  /**
   * JSON:API resource.
   */
  "data": RUMRecoveryCreateData;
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
      type: "RUMRecoveryCreateData",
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
    return RUMRecoveryCreateRequest.attributeTypeMap;
  }

  public constructor() {}
}
