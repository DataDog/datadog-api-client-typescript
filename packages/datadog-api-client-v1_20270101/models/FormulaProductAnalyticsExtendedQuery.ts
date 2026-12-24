/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AudienceFilters } from "./AudienceFilters";
import { BaseProductAnalyticsQuery } from "./BaseProductAnalyticsQuery";
import { FormulaProductAnalyticsExtendedQueryDataSource } from "./FormulaProductAnalyticsExtendedQueryDataSource";
import { FormulaProductAnalyticsExtendedQueryIndexesItem } from "./FormulaProductAnalyticsExtendedQueryIndexesItem";
import { ProductAnalyticsCompute } from "./ProductAnalyticsCompute";
import { ProductAnalyticsGroupBy } from "./ProductAnalyticsGroupBy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Product Analytics extended query supporting labeled actions and audience filters.
 */
export class FormulaProductAnalyticsExtendedQuery {
  /**
   * Audience Filters.
   */
  "audienceFilters"?: AudienceFilters;
  /**
   * Product Analytics Compute.
   */
  "compute": ProductAnalyticsCompute;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaProductAnalyticsExtendedQueryDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<ProductAnalyticsGroupBy>;
  /**
   * List of indexes to query.
   */
  "indexes"?: [FormulaProductAnalyticsExtendedQueryIndexesItem];
  /**
   * the variable name that will be used in a formula
   */
  "name": string;
  /**
   * Base query union for Product Analytics Extended
   * Supports standard event queries and occurrence-based queries
   */
  "query": BaseProductAnalyticsQuery;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    audienceFilters: {
      baseName: "audience_filters",
      type: "AudienceFilters",
    },
    compute: {
      baseName: "compute",
      type: "ProductAnalyticsCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaProductAnalyticsExtendedQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<ProductAnalyticsGroupBy>",
    },
    indexes: {
      baseName: "indexes",
      type: "[FormulaProductAnalyticsExtendedQueryIndexesItem]",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    query: {
      baseName: "query",
      type: "BaseProductAnalyticsQuery",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaProductAnalyticsExtendedQuery.attributeTypeMap;
  }

  public constructor() {}
}
