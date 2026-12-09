/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ErrorTrackingSkipReasonLink } from "./ErrorTrackingSkipReasonLink";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Source-specific explanation of a skip reason.
 */
export class ErrorTrackingSkipReasonExplanation {
  /**
   * Link to a settings page or documentation for a skip reason.
   */
  "link"?: ErrorTrackingSkipReasonLink;
  /**
   * Explanation of why errors were skipped for this reason.
   */
  "meaning": string;
  /**
   * Steps to get these errors tracked, if a resolution is available.
   */
  "resolution"?: string;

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
    link: {
      baseName: "link",
      type: "ErrorTrackingSkipReasonLink",
    },
    meaning: {
      baseName: "meaning",
      type: "string",
      required: true,
    },
    resolution: {
      baseName: "resolution",
      type: "string",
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
    return ErrorTrackingSkipReasonExplanation.attributeTypeMap;
  }

  public constructor() {}
}
