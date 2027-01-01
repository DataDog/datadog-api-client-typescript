/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ComputationScope } from "./ComputationScope";
import { FormulaRetentionQueryDataSource } from "./FormulaRetentionQueryDataSource";
import { FormulaRetentionQuerySampling } from "./FormulaRetentionQuerySampling";
import { RetentionCompute } from "./RetentionCompute";
import { RetentionGroupByItem } from "./RetentionGroupByItem";
import { RetentionSearch } from "./RetentionSearch";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Retention Query.
 */
export class FormulaRetentionQuery {
  /**
   * Defines the scope at which we compute the retention query
   * This can be at the cohort (row) level, return period (column) level, or cell level.
   */
  "computationScope"?: ComputationScope;
  /**
   * Retention Compute.
   */
  "compute": RetentionCompute;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaRetentionQueryDataSource;
  /**
   * Whether to exclude anonymous traffic.
   */
  "excludeAnonymousTraffic"?: boolean;
  /**
   * Retention Group By.
   */
  "groupBy"?: Array<RetentionGroupByItem>;
  /**
   * the variable name that will be used in a formula
   */
  "name": string;
  /**
   * Formula Retention Query Sampling.
   */
  "sampling"?: FormulaRetentionQuerySampling;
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
      type: "ComputationScope",
    },
    compute: {
      baseName: "compute",
      type: "RetentionCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaRetentionQueryDataSource",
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
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    sampling: {
      baseName: "sampling",
      type: "FormulaRetentionQuerySampling",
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
    return FormulaRetentionQuery.attributeTypeMap;
  }

  public constructor() {}
}
