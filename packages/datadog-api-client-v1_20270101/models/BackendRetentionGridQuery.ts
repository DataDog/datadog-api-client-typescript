/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BackendRetentionGridQueryDataSource } from "./BackendRetentionGridQueryDataSource";
import { BackendRetentionGridQuerySampling } from "./BackendRetentionGridQuerySampling";
import { RetentionCompute } from "./RetentionCompute";
import { RetentionGroupByItem } from "./RetentionGroupByItem";
import { RetentionQueryComputationScope } from "./RetentionQueryComputationScope";
import { RetentionSearch } from "./RetentionSearch";
import { RetentionSearchFilters } from "./RetentionSearchFilters";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Backend Retention Grid Query.
 */
export class BackendRetentionGridQuery {
  /**
   * Retention Query Computation Scope.
   */
  "computationScope"?: RetentionQueryComputationScope;
  /**
   * Retention Compute.
   */
  "compute": RetentionCompute;
  /**
   * Data source for the query.
   */
  "dataSource": BackendRetentionGridQueryDataSource;
  /**
   * Whether to exclude anonymous traffic.
   */
  "excludeAnonymousTraffic"?: boolean;
  /**
   * Retention Search Filters.
   */
  "filters"?: RetentionSearchFilters;
  /**
   * Retention Group By.
   */
  "groupBy"?: Array<RetentionGroupByItem>;
  /**
   * Backend Retention Grid Query Sampling.
   */
  "sampling"?: BackendRetentionGridQuerySampling;
  /**
   * Retention Search.
   */
  "search": RetentionSearch;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    computationScope: {
      baseName: "computation_scope",
      type: "RetentionQueryComputationScope",
    },
    compute: {
      baseName: "compute",
      type: "RetentionCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "BackendRetentionGridQueryDataSource",
      required: true,
    },
    excludeAnonymousTraffic: {
      baseName: "exclude_anonymous_traffic",
      type: "boolean",
    },
    filters: {
      baseName: "filters",
      type: "RetentionSearchFilters",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<RetentionGroupByItem>",
    },
    sampling: {
      baseName: "sampling",
      type: "BackendRetentionGridQuerySampling",
    },
    search: {
      baseName: "search",
      type: "RetentionSearch",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return BackendRetentionGridQuery.attributeTypeMap;
  }

  public constructor() {}
}
