/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApmRecommendationsStreamGroupBy } from "./ApmRecommendationsStreamGroupBy";
import { ApmRecommendationsStreamQueryDataSource } from "./ApmRecommendationsStreamQueryDataSource";
import { ListStreamSort } from "./ListStreamSort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Apm Recommendations Stream Query.
 */
export class ApmRecommendationsStreamQuery {
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Software Catalog service tags as `key:value`: OR within a key, AND across keys
   */
  "customServiceTags"?: Array<string>;
  /**
   * Data source for the query.
   */
  "dataSource": ApmRecommendationsStreamQueryDataSource;
  /**
   * Environment name.
   */
  "env"?: string;
  /**
   * What to group and count by. One level only.
   */
  "groupBy"?: Array<ApmRecommendationsStreamGroupBy>;
  /**
   * List of indexes to query.
   */
  "indexes"?: Array<string>;
  /**
   * Return only recommendations in the given priority buckets
   */
  "priorities"?: Array<string>;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * Return only recommendations of the given types (insight subtypes)
   */
  "recommendationTypes"?: Array<string>;
  /**
   * Services.
   */
  "services"?: Array<string>;
  /**
   * List Stream Sort.
   */
  "sort"?: ListStreamSort;
  /**
   * Return only recommendations with the given issue states
   */
  "statuses"?: Array<string>;
  /**
   * Teams.
   */
  "teams"?: Array<string>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    customServiceTags: {
      baseName: "custom_service_tags",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "ApmRecommendationsStreamQueryDataSource",
      required: true,
    },
    env: {
      baseName: "env",
      type: "string",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<ApmRecommendationsStreamGroupBy>",
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
    },
    priorities: {
      baseName: "priorities",
      type: "Array<string>",
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    recommendationTypes: {
      baseName: "recommendation_types",
      type: "Array<string>",
    },
    services: {
      baseName: "services",
      type: "Array<string>",
    },
    sort: {
      baseName: "sort",
      type: "ListStreamSort",
    },
    statuses: {
      baseName: "statuses",
      type: "Array<string>",
    },
    teams: {
      baseName: "teams",
      type: "Array<string>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ApmRecommendationsStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
