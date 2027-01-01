/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaUserJourneyQuerySearch } from "./FormulaUserJourneyQuerySearch";
import { UserJourneyFunnelQueryCompute } from "./UserJourneyFunnelQueryCompute";
import { UserJourneyFunnelQueryDataSource } from "./UserJourneyFunnelQueryDataSource";
import { UserJourneyFunnelQuerySampling } from "./UserJourneyFunnelQuerySampling";
import { UserJourneyGroupBy } from "./UserJourneyGroupBy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * User Journey Funnel Query.
 */
export class UserJourneyFunnelQuery {
  /**
   * Aggregation computation configuration.
   */
  "compute": UserJourneyFunnelQueryCompute;
  /**
   * Data source for the query.
   */
  "dataSource": UserJourneyFunnelQueryDataSource;
  /**
   * Whether to exclude anonymous traffic.
   */
  "excludeAnonymousTraffic"?: boolean;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<UserJourneyGroupBy>;
  /**
   * User Journey Funnel Query Sampling.
   */
  "sampling"?: UserJourneyFunnelQuerySampling;
  /**
   * Formula User Journey Query Search.
   */
  "search": FormulaUserJourneyQuerySearch;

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
      type: "UserJourneyFunnelQueryCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "UserJourneyFunnelQueryDataSource",
      required: true,
    },
    excludeAnonymousTraffic: {
      baseName: "exclude_anonymous_traffic",
      type: "boolean",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<UserJourneyGroupBy>",
    },
    sampling: {
      baseName: "sampling",
      type: "UserJourneyFunnelQuerySampling",
    },
    search: {
      baseName: "search",
      type: "FormulaUserJourneyQuerySearch",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return UserJourneyFunnelQuery.attributeTypeMap;
  }

  public constructor() {}
}
