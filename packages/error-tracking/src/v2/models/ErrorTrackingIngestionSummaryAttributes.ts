import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ErrorTrackingSkippedErrors } from "./ErrorTrackingSkippedErrors";
import { ErrorTrackingTrackedErrors } from "./ErrorTrackingTrackedErrors";

/**
 * Attributes of an Error Tracking ingestion summary.
 */
export class ErrorTrackingIngestionSummaryAttributes {
  /**
   * Skipped error counts per source and skip reason.
   */
  "skippedErrors": Array<ErrorTrackingSkippedErrors>;
  /**
   * Tracked error counts per source.
   */
  "trackedErrors": Array<ErrorTrackingTrackedErrors>;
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
    skippedErrors: {
      baseName: "skipped_errors",
      type: "Array<ErrorTrackingSkippedErrors>",
      required: true,
    },
    trackedErrors: {
      baseName: "tracked_errors",
      type: "Array<ErrorTrackingTrackedErrors>",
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
    return ErrorTrackingIngestionSummaryAttributes.attributeTypeMap;
  }

  public constructor() {}
}
