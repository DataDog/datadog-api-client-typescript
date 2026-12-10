/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { QuerySortOrder } from "./QuerySortOrder";
import { RecommendationsAggregateFunction } from "./RecommendationsAggregateFunction";
import { RecommendationsAggregateSortType } from "./RecommendationsAggregateSortType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Order of the buckets of one `group_by` field. Without a sort, buckets are ordered alphabetically, in
 * ascending order. A sort without `order` is descending.
 */
export class RecommendationsAggregateSort {
  /**
   * Aggregation to compute. `cardinality` counts distinct values; `pc75` to `pc99` are percentiles.
   */
  "aggregation"?: RecommendationsAggregateFunction;
  /**
   * Field of the compute to sort by (only for `type: measure`). `aggregation` and `expression` must
   * match one of the request's computes; for `count`, the expression can be omitted.
   */
  "expression"?: string;
  /**
   * Direction of sort.
   */
  "order"?: QuerySortOrder;
  /**
   * `alphabetical` orders by the field's value; `measure` orders by one of the request's computes.
   */
  "type"?: RecommendationsAggregateSortType;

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
    aggregation: {
      baseName: "aggregation",
      type: "RecommendationsAggregateFunction",
    },
    expression: {
      baseName: "expression",
      type: "string",
    },
    order: {
      baseName: "order",
      type: "QuerySortOrder",
    },
    type: {
      baseName: "type",
      type: "RecommendationsAggregateSortType",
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
    return RecommendationsAggregateSort.attributeTypeMap;
  }

  public constructor() {}
}
