import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * One point of a `timeseries` compute.
 */
export class RecommendationsAggregateBucketValueTimeseriesPoint {
  /**
   * Start of the point's interval. Intervals start at 00:00 UTC, so with `interval: 1d` each point
   * is the UTC day of one generation.
   */
  "time": Date;
  /**
   * The value for this point.
   */
  "value": number;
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
    time: {
      baseName: "time",
      type: "Date",
      required: true,
      format: "date-time",
    },
    value: {
      baseName: "value",
      type: "number",
      required: true,
      format: "double",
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
    return RecommendationsAggregateBucketValueTimeseriesPoint.attributeTypeMap;
  }

  public constructor() {}
}
