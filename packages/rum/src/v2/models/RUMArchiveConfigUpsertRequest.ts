import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMArchiveConfigUpsertData } from "./RUMArchiveConfigUpsertData";

/**
 * JSON:API document.
 */
export class RUMArchiveConfigUpsertRequest {
  /**
   * JSON:API resource.
   */
  "data": RUMArchiveConfigUpsertData;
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
      type: "RUMArchiveConfigUpsertData",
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
    return RUMArchiveConfigUpsertRequest.attributeTypeMap;
  }

  public constructor() {}
}
