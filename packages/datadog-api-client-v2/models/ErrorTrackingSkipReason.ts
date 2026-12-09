/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ErrorTrackingSkipReasonAttributes } from "./ErrorTrackingSkipReasonAttributes";
import { ErrorTrackingSkipReasonType } from "./ErrorTrackingSkipReasonType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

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
