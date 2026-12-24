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
 * Query the events platform for a list of events - also supports optional aggregations
 */
export class CompositeEventsPlatformQuery {
  /**
   * Which columns to select from each event in the list or from the aggregation. The default when nothing is specified is 'SELECT *'
   */
  "columns"?: Array<ListColumn>;
  /**
   * Aggregation computation configuration.
   */
  "compute"?: Array<AggregateCompute>;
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
  "groupBy"?: Array<FormulaAndFunctionEventQueryGroupBy>;
  /**
   * List of indexes to query.
   */
  "indexes"?: Array<string>;
  /**
   * Name for this query in formulas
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
    columns: {
      baseName: "columns",
      type: "Array<ListColumn>",
    },
    compute: {
      baseName: "compute",
      type: "Array<AggregateCompute>",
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
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CompositeEventsPlatformQuery.attributeTypeMap;
  }

  public constructor() {}
}
