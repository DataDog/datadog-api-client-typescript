/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Metadata for scores response.
 */
export class PaginatedResponseMeta {
  /**
   * Number of entities in this response.
   */
  "count": Int64;
  /**
   * On campaign lists, the number of campaigns that match the filters. `total` is then the number of campaigns in the organization.
   */
  "filteredTotal"?: Int64;
  /**
   * Pagination limit.
   */
  "limit": Int64;
  /**
   * Pagination offset.
   */
  "offset": Int64;
  /**
   * Total number of entities available.
   */
  "total": Int64;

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
    filteredTotal: {
      baseName: "filtered_total",
      type: "number",
      format: "int64",
    },
    limit: {
      baseName: "limit",
      type: "number",
      required: true,
      format: "int64",
    },
    offset: {
      baseName: "offset",
      type: "number",
      required: true,
      format: "int64",
    },
    total: {
      baseName: "total",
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
    return PaginatedResponseMeta.attributeTypeMap;
  }

  public constructor() {}
}
