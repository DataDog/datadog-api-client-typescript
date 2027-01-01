/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetCompute } from "./DatasetCompute";
import { DatasetGroupBy } from "./DatasetGroupBy";
import { DatasetSort } from "./DatasetSort";
import { FormulaDatasetQueryDataSource } from "./FormulaDatasetQueryDataSource";
import { PublishedDatasetProvider } from "./PublishedDatasetProvider";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query over a Published Analysis Dataset.
 * These are user-creatable persisted query configurations that can be exported from a known published-dataset provider (e.g. Notebooks or DDSQL Editor)
 * When the dataset is queried, the backend looks up the persisted definition, evaluates it, and returns its data.
 * If the dataset was persisted with a fixed time frame, that is used. Otherwise, the dataset's query inherits the time frame used by the caller of the formulas API
 */
export class FormulaDatasetQuery {
  /**
   * Aggregation to compute over a dataset data. Only one compute dimension will be supported for now as it's a current limitation of F&F.
   */
  "compute": Array<DatasetCompute>;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaDatasetQueryDataSource;
  /**
   * An opaque id allowing the BE to retrieve the provider id and the dataset id internal to the provider in order to run the query.
   */
  "datasetId": string;
  /**
   * Product page that published the dataset queried by a `DatasetListQuery`. `ddsql_query` is the only provider currently supported for host map widgets.
   */
  "datasetProvider": PublishedDatasetProvider;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<DatasetGroupBy>;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * the variable name that will be used in a formula
   */
  "name": string;
  /**
   * Filter to apply on the dataset before aggregating. Uses events-platform search syntax.
   */
  "queryFilter"?: string;
  /**
   * Sorting rule to apply over aggregation results. For now, only sorting by one column is supported by the BE.
   */
  "sort"?: Array<DatasetSort>;
  /**
   * The dataset column to use as the time dimension for time series queries
   */
  "timeColumn"?: string;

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
      type: "Array<DatasetCompute>",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaDatasetQueryDataSource",
      required: true,
    },
    datasetId: {
      baseName: "dataset_id",
      type: "string",
      required: true,
    },
    datasetProvider: {
      baseName: "dataset_provider",
      type: "PublishedDatasetProvider",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<DatasetGroupBy>",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    queryFilter: {
      baseName: "query_filter",
      type: "string",
    },
    sort: {
      baseName: "sort",
      type: "Array<DatasetSort>",
    },
    timeColumn: {
      baseName: "time_column",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaDatasetQuery.attributeTypeMap;
  }

  public constructor() {}
}
