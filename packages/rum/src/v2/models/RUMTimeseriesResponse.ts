import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMTimeseriesResource } from "./RUMTimeseriesResource";

/**
 * JSON:API response for the session timeseries query.
 */
export class RUMTimeseriesResponse {
  /**
   * JSON:API resource for the query result.
   */
  "data": RUMTimeseriesResource;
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
      type: "RUMTimeseriesResource",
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
    return RUMTimeseriesResponse.attributeTypeMap;
  }

  public constructor() {}
}
