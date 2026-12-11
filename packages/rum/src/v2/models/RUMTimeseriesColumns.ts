import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Aligned timestamp and value columns.
 */
export class RUMTimeseriesColumns {
  /**
   * Sorted Unix nanosecond timestamps encoded as decimal strings. Duplicate timestamps are retained.
   */
  "timestamps": Array<string>;
  /**
   * Value columns keyed by signal dimension. Every column has the same length as the timestamp array.
   */
  "values": { [key: string]: Array<number> };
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
    timestamps: {
      baseName: "timestamps",
      type: "Array<string>",
      required: true,
    },
    values: {
      baseName: "values",
      type: "{ [key: string]: Array<number>; }",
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
    return RUMTimeseriesColumns.attributeTypeMap;
  }

  public constructor() {}
}
