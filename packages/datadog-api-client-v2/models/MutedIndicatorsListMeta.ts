/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MutedIndicatorsTotals } from "./MutedIndicatorsTotals";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Pagination metadata for the muted indicators list.
 */
export class MutedIndicatorsListMeta {
  /**
   * Whether more results are available after this page.
   */
  "hasMore": boolean;
  /**
   * Number of indicators matching the query.
   */
  "total": Int64;
  /**
   * Number of muted indicators matching the query, broken down by scope. An indicator muted both
   * globally and by the organization counts toward `all`, `global`, and `org`.
   */
  "totals": MutedIndicatorsTotals;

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
    hasMore: {
      baseName: "has_more",
      type: "boolean",
      required: true,
    },
    total: {
      baseName: "total",
      type: "number",
      required: true,
      format: "int64",
    },
    totals: {
      baseName: "totals",
      type: "MutedIndicatorsTotals",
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
    return MutedIndicatorsListMeta.attributeTypeMap;
  }

  public constructor() {}
}
