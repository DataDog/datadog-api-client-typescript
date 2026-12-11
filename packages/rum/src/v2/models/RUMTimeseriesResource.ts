import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMTimeseriesAttributes } from "./RUMTimeseriesAttributes";
import { RUMTimeseriesType } from "./RUMTimeseriesType";

/**
 * JSON:API resource for the query result.
 */
export class RUMTimeseriesResource {
  /**
   * Samples for the requested session timeseries.
   */
  "attributes": RUMTimeseriesAttributes;
  /**
   * Deterministic identifier for the request parameters.
   */
  "id": string;
  /**
   * JSON:API resource type for RUM session timeseries.
   */
  "type": RUMTimeseriesType;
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
      type: "RUMTimeseriesAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RUMTimeseriesType",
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
    return RUMTimeseriesResource.attributeTypeMap;
  }

  public constructor() {}
}
