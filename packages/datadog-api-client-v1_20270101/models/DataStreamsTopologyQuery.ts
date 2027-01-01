/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DataStreamsTopologyQueryDataSource } from "./DataStreamsTopologyQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data Streams Topology Query.
 */
export class DataStreamsTopologyQuery {
  /**
   * Data source for the query.
   */
  "dataSource": DataStreamsTopologyQueryDataSource;
  /**
   * Env and hostGroup selections (supports multiple selections).
   */
  "filters": Array<string>;
  /**
   * Query string used to filter results. An empty string matches all entries.
   */
  "queryString"?: string;
  /**
   * APM service name.
   */
  "service"?: string;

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
      type: "DataStreamsTopologyQueryDataSource",
      required: true,
    },
    filters: {
      baseName: "filters",
      type: "Array<string>",
      required: true,
    },
    queryString: {
      baseName: "query_string",
      type: "string",
    },
    service: {
      baseName: "service",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DataStreamsTopologyQuery.attributeTypeMap;
  }

  public constructor() {}
}
