import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Aggregations for the requested session timeseries.
 */
export class RUMTimeseriesAggregateAttributes {
  /**
   * Aggregation results keyed by value column name.
   */
  "aggregations": { [key: string]: { [key: string]: number } };
  /**
   * Number of timestamps included in the aggregation window.
   */
  "count": number;
  /**
   * Requested timeseries name.
   */
  "name": string;
  /**
   * Stored timeseries schema (`object-v2`).
   */
  "schema": string;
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
    aggregations: {
      baseName: "aggregations",
      type: "{ [key: string]: { [key: string]: number; }; }",
      required: true,
    },
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    schema: {
      baseName: "schema",
      type: "string",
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
    return RUMTimeseriesAggregateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
