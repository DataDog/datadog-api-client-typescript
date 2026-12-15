import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The time range read: the request's `from` and `to` resolved to the millisecond (a fractional
 * time rounds up), or their defaults. The range includes the events with `from` <= timestamp < `to`.
 */
export class CostRecommendationWindow {
  /**
   * Start of the range, inclusive.
   */
  "from": Date;
  /**
   * End of the range, exclusive.
   */
  "to": Date;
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
    from: {
      baseName: "from",
      type: "Date",
      required: true,
      format: "date-time",
    },
    to: {
      baseName: "to",
      type: "Date",
      required: true,
      format: "date-time",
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
    return CostRecommendationWindow.attributeTypeMap;
  }

  public constructor() {}
}
