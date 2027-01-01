/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AggregateCompute } from "./AggregateCompute";
import { FormulaAndFunctionEventQueryDefinitionSearch } from "../../datadog-api-client-v1/models/FormulaAndFunctionEventQueryDefinitionSearch";
import { FormulaAndFunctionEventQueryGroupBy } from "./FormulaAndFunctionEventQueryGroupBy";
import { FormulaAndFunctionEventsDataSource } from "./FormulaAndFunctionEventsDataSource";
import { ListColumn } from "./ListColumn";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Events Platform query when used as a sub-query (i.e. as the right side of the joined query)
 * This version requires aggregation and grouping to be defined
 */
export class CompositeEventsPlatformSubQueryDefinition {
  /**
   * Columns to display.
   */
  "columns"?: Array<ListColumn>;
  /**
   * Aggregation computation configuration.
   */
  "compute": Array<AggregateCompute>;
  /**
   * Compute count.
   */
  "computeCount"?: boolean;
  /**
   * Formula And Function Events Data Source.
   */
  "dataSource": FormulaAndFunctionEventsDataSource;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy": Array<FormulaAndFunctionEventQueryGroupBy>;
  /**
   * List of indexes to query.
   */
  "indexes"?: Array<string>;
  /**
   * Name.
   */
  "name": string;
  /**
   * Search query configuration for events-platform queries.
   */
  "search"?: FormulaAndFunctionEventQueryDefinitionSearch;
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
    columns: {
      baseName: "columns",
      type: "Array<ListColumn>",
    },
    compute: {
      baseName: "compute",
      type: "Array<AggregateCompute>",
      required: true,
    },
    computeCount: {
      baseName: "compute_count",
      type: "boolean",
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaAndFunctionEventsDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<FormulaAndFunctionEventQueryGroupBy>",
      required: true,
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    search: {
      baseName: "search",
      type: "FormulaAndFunctionEventQueryDefinitionSearch",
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
    return CompositeEventsPlatformSubQueryDefinition.attributeTypeMap;
  }

  public constructor() {}
}
