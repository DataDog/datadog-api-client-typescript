import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ErrorTrackingIngestionSource } from "./ErrorTrackingIngestionSource";
import { ErrorTrackingIngestionTop } from "./ErrorTrackingIngestionTop";

/**
 * Tracked error counts for one source.
 */
export class ErrorTrackingTrackedErrors {
  /**
   * Number of tracked errors for this source.
   */
  "count": number;
  /**
   * Event search query that finds these tracked errors on the source.
   */
  "query": string;
  /**
   * Error Tracking ingestion source.
   */
  "source": ErrorTrackingIngestionSource;
  /**
   * Top breakdown of where errors come from.
   */
  "top": ErrorTrackingIngestionTop;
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
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    source: {
      baseName: "source",
      type: "ErrorTrackingIngestionSource",
      required: true,
    },
    top: {
      baseName: "top",
      type: "ErrorTrackingIngestionTop",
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
    return ErrorTrackingTrackedErrors.attributeTypeMap;
  }

  public constructor() {}
}
