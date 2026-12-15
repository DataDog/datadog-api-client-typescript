import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMAggregateSortType } from "./RUMAggregateSortType";
import { RUMAggregationFunction } from "./RUMAggregationFunction";
import { RUMSortOrder } from "./RUMSortOrder";

/**
 * A sort rule.
 */
export class RUMAggregateSort {
  /**
   * An aggregation function. `count` counts events and needs no metric. `cardinality` counts the distinct values of the metric. `sum`, `min`, `max`, `avg`, `median`, and the percentiles (`pc75` to `pc99`) apply to a numeric metric such as `@view.loading_time`.
   */
  "aggregation"?: RUMAggregationFunction;
  /**
   * The metric to sort by (only used for `type=measure`).
   */
  "metric"?: string;
  /**
   * The order to use, ascending or descending.
   */
  "order"?: RUMSortOrder;
  /**
   * The type of sorting algorithm. `alphabetical` sorts buckets by the facet value, while `measure` sorts them by a computed aggregation. A sort that sets `aggregation` or `metric` must use `measure`.
   */
  "type"?: RUMAggregateSortType;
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
      type: "RUMAggregationFunction",
    },
    metric: {
      baseName: "metric",
      type: "string",
    },
    order: {
      baseName: "order",
      type: "RUMSortOrder",
    },
    type: {
      baseName: "type",
      type: "RUMAggregateSortType",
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
    return RUMAggregateSort.attributeTypeMap;
  }

  public constructor() {}
}
