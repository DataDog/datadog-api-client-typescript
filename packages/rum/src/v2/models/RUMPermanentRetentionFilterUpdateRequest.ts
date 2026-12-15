import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMPermanentRetentionFilterUpdateData } from "./RUMPermanentRetentionFilterUpdateData";

/**
 * The permanent RUM retention filter body to update.
 */
export class RUMPermanentRetentionFilterUpdateRequest {
  /**
   * The new permanent RUM retention filter configuration to update.
   */
  "data": RUMPermanentRetentionFilterUpdateData;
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
      type: "RUMPermanentRetentionFilterUpdateData",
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
    return RUMPermanentRetentionFilterUpdateRequest.attributeTypeMap;
  }

  public constructor() {}
}
