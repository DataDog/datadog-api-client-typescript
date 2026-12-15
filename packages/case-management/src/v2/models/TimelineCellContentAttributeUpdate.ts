import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { TimelineCellContentAttributeChange } from "./TimelineCellContentAttributeChange";

/**
 * The content of an `ATTRIBUTE_UPDATE` timeline cell.
 */
export class TimelineCellContentAttributeUpdate {
  /**
   * The fields that changed.
   */
  "attributes": Array<TimelineCellContentAttributeChange>;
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
      type: "Array<TimelineCellContentAttributeChange>",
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
    return TimelineCellContentAttributeUpdate.attributeTypeMap;
  }

  public constructor() {}
}
