import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMTimeseriesColumns } from "./RUMTimeseriesColumns";

/**
 * Samples for the requested session timeseries.
 */
export class RUMTimeseriesAttributes {
  /**
   * Aligned timestamp and value columns.
   */
  "data": RUMTimeseriesColumns;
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
    data: {
      baseName: "data",
      type: "RUMTimeseriesColumns",
      required: true,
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
    return RUMTimeseriesAttributes.attributeTypeMap;
  }

  public constructor() {}
}
