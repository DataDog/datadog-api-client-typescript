/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ProductAnalyticsEventOccurrenceQueryDataSource } from "./ProductAnalyticsEventOccurrenceQueryDataSource";
import { ProductAnalyticsEventOccurrenceQuerySearch } from "./ProductAnalyticsEventOccurrenceQuerySearch";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Product Analytics Event Occurrence Query.
 */
export class ProductAnalyticsEventOccurrenceQuery {
  /**
   * Data source for the query.
   */
  "dataSource": ProductAnalyticsEventOccurrenceQueryDataSource;
  /**
   * Product Analytics Event Occurrence Query Search.
   */
  "search": ProductAnalyticsEventOccurrenceQuerySearch;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    dataSource: {
      baseName: "data_source",
      type: "ProductAnalyticsEventOccurrenceQueryDataSource",
      required: true,
    },
    search: {
      baseName: "search",
      type: "ProductAnalyticsEventOccurrenceQuerySearch",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ProductAnalyticsEventOccurrenceQuery.attributeTypeMap;
  }

  public constructor() {}
}
