import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ErrorTrackingIngestionSummaryAttributes } from "./ErrorTrackingIngestionSummaryAttributes";
import { ErrorTrackingIngestionSummaryType } from "./ErrorTrackingIngestionSummaryType";

/**
 * Error Tracking ingestion summary resource.
 */
export class ErrorTrackingIngestionSummary {
  /**
   * Attributes of an Error Tracking ingestion summary.
   */
  "attributes": ErrorTrackingIngestionSummaryAttributes;
  /**
   * Deterministic identifier for the queried scope.
   */
  "id": string;
  /**
   * Type of the ingestion summary resource.
   */
  "type": ErrorTrackingIngestionSummaryType;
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
      type: "ErrorTrackingIngestionSummaryAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ErrorTrackingIngestionSummaryType",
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
    return ErrorTrackingIngestionSummary.attributeTypeMap;
  }

  public constructor() {}
}
