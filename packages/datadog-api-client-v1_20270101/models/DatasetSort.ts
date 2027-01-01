/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetSortAggregation } from "./DatasetSortAggregation";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Dataset Sort.
 */
export class DatasetSort {
  /**
   * The aggregation to use for sorting. Can be one of the EventsAggregation enum values or 'group' to sort on a grouping column
   */
  "aggregation": DatasetSortAggregation;
  /**
   * Column configuration.
   */
  "column"?: string;
  /**
   * Query Sort Order.
   */
  "order": QuerySortOrder;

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
      type: "DatasetSortAggregation",
      required: true,
    },
    column: {
      baseName: "column",
      type: "string",
    },
    order: {
      baseName: "order",
      type: "QuerySortOrder",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DatasetSort.attributeTypeMap;
  }

  public constructor() {}
}
