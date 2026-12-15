import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ErrorTrackingIngestionSummary } from "./ErrorTrackingIngestionSummary";

/**
 * Response containing the Error Tracking ingestion summary.
 */
export class ErrorTrackingIngestionSummaryResponse {
  /**
   * Error Tracking ingestion summary resource.
   */
  "data": ErrorTrackingIngestionSummary;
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
      type: "ErrorTrackingIngestionSummary",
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
    return ErrorTrackingIngestionSummaryResponse.attributeTypeMap;
  }

  public constructor() {}
}
