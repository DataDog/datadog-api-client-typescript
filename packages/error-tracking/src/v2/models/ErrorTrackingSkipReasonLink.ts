import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * Link to a settings page or documentation for a skip reason.
 */
export class ErrorTrackingSkipReasonLink {
  /**
   * Link destination URL.
   */
  "href": string;
  /**
   * Display text for the link.
   */
  "label": string;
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
    href: {
      baseName: "href",
      type: "string",
      required: true,
    },
    label: {
      baseName: "label",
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
    return ErrorTrackingSkipReasonLink.attributeTypeMap;
  }

  public constructor() {}
}
