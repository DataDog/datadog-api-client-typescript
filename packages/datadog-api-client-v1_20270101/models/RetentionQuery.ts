/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RetentionCompute } from "./RetentionCompute";
import { RetentionGroupByItem } from "./RetentionGroupByItem";
import { RetentionQueryComputationScope } from "./RetentionQueryComputationScope";
import { RetentionQueryDataSource } from "./RetentionQueryDataSource";
import { RetentionQuerySampling } from "./RetentionQuerySampling";
import { RetentionSearch } from "./RetentionSearch";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Retention Query.
 */
export class RetentionQuery {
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
  "dataSource": RetentionQueryDataSource;
  /**
   * Whether to exclude anonymous traffic.
   */
  "excludeAnonymousTraffic"?: boolean;
  /**
   * Retention Group By.
   */
  "groupBy"?: Array<RetentionGroupByItem>;
  /**
   * Retention Query Sampling.
   */
  "sampling"?: RetentionQuerySampling;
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
      type: "RetentionQueryDataSource",
      required: true,
    },
    excludeAnonymousTraffic: {
      baseName: "exclude_anonymous_traffic",
      type: "boolean",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<RetentionGroupByItem>",
    },
    sampling: {
      baseName: "sampling",
      type: "RetentionQuerySampling",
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
    return RetentionQuery.attributeTypeMap;
  }

  public constructor() {}
}
