import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * The time window of the event query, as Unix timestamps in milliseconds.
 */
export class QueryEventFilteredUsersRequestDataAttributesEventQueryTimeFrame {
  /**
   * End of the time frame as a Unix timestamp in milliseconds. `0` means now.
   */
  "end"?: number;
  /**
   * Start of the time frame as a Unix timestamp in milliseconds. It must not be after `end`.
   */
  "start"?: number;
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
    end: {
      baseName: "end",
      type: "number",
      format: "int64",
    },
    start: {
      baseName: "start",
      type: "number",
      format: "int64",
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
    return QueryEventFilteredUsersRequestDataAttributesEventQueryTimeFrame.attributeTypeMap;
  }

  public constructor() {}
}
