/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaGraphQueryCompute } from "./FormulaGraphQueryCompute";
import { FormulaGraphQueryDataSource } from "./FormulaGraphQueryDataSource";
import { FormulaGraphQueryGroupByItem } from "./FormulaGraphQueryGroupByItem";
import { FormulaSemanticMode } from "./FormulaSemanticMode";
import { GraphQuerySearch } from "./GraphQuerySearch";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Graph Query.
 */
export class FormulaGraphQuery {
  /**
   * Aggregation computation configuration.
   */
  "compute": FormulaGraphQueryCompute;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaGraphQueryDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<FormulaGraphQueryGroupByItem>;
  /**
   * the variable name that will be used in a formula
   */
  "name": string;
  /**
   * Graph query search definition mapping step names to event query filter strings.
   */
  "search": GraphQuerySearch;
  /**
   * Semantic mode for metrics queries.
   * - `native`: Only include data matching the metric name specified in the query.
   * - `combined`: Include data for the named metric as well as equivalent metrics from other naming schemes (such as OpenTelemetry).
   */
  "semanticMode"?: FormulaSemanticMode;
  /**
   * Storage Type.
   */
  "storage"?: StorageType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    compute: {
      baseName: "compute",
      type: "FormulaGraphQueryCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaGraphQueryDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<FormulaGraphQueryGroupByItem>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    search: {
      baseName: "search",
      type: "GraphQuerySearch",
      required: true,
    },
    semanticMode: {
      baseName: "semantic_mode",
      type: "FormulaSemanticMode",
    },
    storage: {
      baseName: "storage",
      type: "StorageType",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaGraphQuery.attributeTypeMap;
  }

  public constructor() {}
}
