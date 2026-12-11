import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ErrorTrackingSkipReasonAttributes } from "./ErrorTrackingSkipReasonAttributes";
import { ErrorTrackingSkipReasonType } from "./ErrorTrackingSkipReasonType";

/**
 * Error Tracking skip reason resource.
 */
export class ErrorTrackingSkipReason {
  /**
   * Attributes of an Error Tracking skip reason.
   */
  "attributes": ErrorTrackingSkipReasonAttributes;
  /**
   * Identifier of the skip reason stored on skipped events.
   */
  "id": string;
  /**
   * Type of the skip reason resource.
   */
  "type": ErrorTrackingSkipReasonType;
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
      type: "ErrorTrackingSkipReasonAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ErrorTrackingSkipReasonType",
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
    return ErrorTrackingSkipReason.attributeTypeMap;
  }

  public constructor() {}
}
