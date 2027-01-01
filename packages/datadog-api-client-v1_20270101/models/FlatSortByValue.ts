/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FlatSortByValueProperty } from "./FlatSortByValueProperty";
import { HeatGridSortAggregation } from "./HeatGridSortAggregation";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Flat Sort By Value.
 */
export class FlatSortByValue {
  /**
   * Heat Grid Sort Aggregation.
   */
  "aggregation": HeatGridSortAggregation;
  /**
   * Query Sort Order.
   */
  "order": QuerySortOrder;
  /**
   * Flat Sort By Value Property.
   */
  "property": FlatSortByValueProperty;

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
      type: "HeatGridSortAggregation",
      required: true,
    },
    order: {
      baseName: "order",
      type: "QuerySortOrder",
      required: true,
    },
    property: {
      baseName: "property",
      type: "FlatSortByValueProperty",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FlatSortByValue.attributeTypeMap;
  }

  public constructor() {}
}
