import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMTimeseriesAggregateResource } from "./RUMTimeseriesAggregateResource";

/**
 * JSON:API response for the session timeseries query.
 */
export class RUMTimeseriesAggregateResponse {
  /**
   * JSON:API resource for the query result.
   */
  "data": RUMTimeseriesAggregateResource;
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
      type: "RUMTimeseriesAggregateResource",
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
    return RUMTimeseriesAggregateResponse.attributeTypeMap;
  }

  public constructor() {}
}
