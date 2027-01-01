/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetListQueryDataSource } from "./DatasetListQueryDataSource";
import { DatasetListQuerySort } from "./DatasetListQuerySort";
import { PublishedDatasetProvider } from "./PublishedDatasetProvider";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query that lists the rows of a published dataset (a DDSQL query) without aggregation.
 */
export class DatasetListQuery {
  /**
   * Data source for the query.
   */
  "dataSource": DatasetListQueryDataSource;
  /**
   * Dataset id.
   */
  "datasetId": string | null;
  /**
   * Product page that published the dataset queried by a `DatasetListQuery`. `ddsql_query` is the only provider currently supported for host map widgets.
   */
  "datasetProvider": PublishedDatasetProvider;
  /**
   * Filter applied to the dataset's rows, using events-style search syntax.
   */
  "filter"?: string;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Sort configuration for dataset list queries.
   */
  "sort"?: DatasetListQuerySort;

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
      type: "DatasetListQueryDataSource",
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
    filter: {
      baseName: "filter",
      type: "string",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    sort: {
      baseName: "sort",
      type: "DatasetListQuerySort",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DatasetListQuery.attributeTypeMap;
  }

  public constructor() {}
}
