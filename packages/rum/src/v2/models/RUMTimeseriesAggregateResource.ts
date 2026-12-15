import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMTimeseriesAggregateAttributes } from "./RUMTimeseriesAggregateAttributes";
import { RUMTimeseriesAggregateType } from "./RUMTimeseriesAggregateType";

/**
 * JSON:API resource for the query result.
 */
export class RUMTimeseriesAggregateResource {
  /**
   * Aggregations for the requested session timeseries.
   */
  "attributes": RUMTimeseriesAggregateAttributes;
  /**
   * Deterministic identifier for the request parameters.
   */
  "id": string;
  /**
   * JSON:API resource type for RUM session timeseries aggregations.
   */
  "type": RUMTimeseriesAggregateType;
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
      type: "RUMTimeseriesAggregateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RUMTimeseriesAggregateType",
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
    return RUMTimeseriesAggregateResource.attributeTypeMap;
  }

  public constructor() {}
}
