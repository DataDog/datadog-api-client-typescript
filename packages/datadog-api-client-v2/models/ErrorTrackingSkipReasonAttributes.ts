/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ErrorTrackingSkipReasonExplanation } from "./ErrorTrackingSkipReasonExplanation";
import { ErrorTrackingSkipReasonManagedIn } from "./ErrorTrackingSkipReasonManagedIn";
import { ErrorTrackingSkipReasonSeverity } from "./ErrorTrackingSkipReasonSeverity";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an Error Tracking skip reason.
 */
export class ErrorTrackingSkipReasonAttributes {
  /**
   * Category of the skip reason.
   */
  "category": string;
  /**
   * Explanations for a skip reason, keyed by source.
   */
  "explanations": { [key: string]: ErrorTrackingSkipReasonExplanation };
  /**
   * Error Tracking settings page where you manage the skip reason.
   */
  "managedIn"?: ErrorTrackingSkipReasonManagedIn;
  /**
   * Whether the skip reason indicates a problem to fix or expected behavior.
   */
  "severity": ErrorTrackingSkipReasonSeverity;
  /**
   * Human-readable title of the skip reason.
   */
  "title": string;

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
    explanations: {
      baseName: "explanations",
      type: "{ [key: string]: ErrorTrackingSkipReasonExplanation; }",
      required: true,
    },
    managedIn: {
      baseName: "managed_in",
      type: "ErrorTrackingSkipReasonManagedIn",
    },
    severity: {
      baseName: "severity",
      type: "ErrorTrackingSkipReasonSeverity",
      required: true,
    },
    title: {
      baseName: "title",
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
    return ErrorTrackingSkipReasonAttributes.attributeTypeMap;
  }

  public constructor() {}
}
