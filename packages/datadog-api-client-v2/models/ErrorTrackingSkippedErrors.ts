/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ErrorTrackingIngestionSource } from "./ErrorTrackingIngestionSource";
import { ErrorTrackingIngestionTop } from "./ErrorTrackingIngestionTop";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Skipped error counts for one source and skip reason.
 */
export class ErrorTrackingSkippedErrors {
  /**
   * Category of the skip reason.
   */
  "category": string;
  /**
   * Number of skipped errors for this source and reason.
   */
  "count": Int64;
  /**
   * Event search query that finds these skipped errors on the source.
   */
  "query": string;
  /**
   * Identifier of the skip reason stored on skipped events.
   */
  "reason": string;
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
    category: {
      baseName: "category",
      type: "string",
      required: true,
    },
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
    reason: {
      baseName: "reason",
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
    return ErrorTrackingSkippedErrors.attributeTypeMap;
  }

  public constructor() {}
}
