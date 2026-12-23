/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SyntheticsListTestsResponsePagination } from "./SyntheticsListTestsResponsePagination";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Metadata for paginated responses from the Get the list of all Synthetic tests endpoint.
 * The Search Synthetic tests with filters endpoint does not return this metadata.
 */
export class SyntheticsListTestsResponseMeta {
  /**
   * Numbered pagination metadata.
   */
  "pagination"?: SyntheticsListTestsResponsePagination;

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
    pagination: {
      baseName: "pagination",
      type: "SyntheticsListTestsResponsePagination",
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
    return SyntheticsListTestsResponseMeta.attributeTypeMap;
  }

  public constructor() {}
}
