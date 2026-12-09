/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ErrorTrackingIngestionSummaryAttributes } from "./ErrorTrackingIngestionSummaryAttributes";
import { ErrorTrackingIngestionSummaryType } from "./ErrorTrackingIngestionSummaryType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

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
