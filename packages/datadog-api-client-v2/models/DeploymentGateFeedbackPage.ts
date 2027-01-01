/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Cursor pagination information for deployment gate feedback.
 */
export class DeploymentGateFeedbackPage {
  /**
   * Cursor used for the current page. Empty string on the first page.
   */
  "cursor": string;
  /**
   * Opaque cursor for the next page. Absent on the final page.
   */
  "nextCursor"?: string;
  /**
   * Requested maximum number of feedback records in this page.
   */
  "size": Int64;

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
    cursor: {
      baseName: "cursor",
      type: "string",
      required: true,
    },
    nextCursor: {
      baseName: "next_cursor",
      type: "string",
    },
    size: {
      baseName: "size",
      type: "number",
      required: true,
      format: "int64",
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
    return DeploymentGateFeedbackPage.attributeTypeMap;
  }

  public constructor() {}
}
