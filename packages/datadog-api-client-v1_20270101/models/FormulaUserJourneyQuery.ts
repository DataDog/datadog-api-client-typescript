/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaUserJourneyQueryCompute } from "./FormulaUserJourneyQueryCompute";
import { FormulaUserJourneyQueryDataSource } from "./FormulaUserJourneyQueryDataSource";
import { FormulaUserJourneyQuerySearch } from "./FormulaUserJourneyQuerySearch";
import { StorageType } from "./StorageType";
import { UserJourneyGroupBy } from "./UserJourneyGroupBy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula User Journey Query.
 */
export class FormulaUserJourneyQuery {
  /**
   * Aggregation computation configuration.
   */
  "compute": FormulaUserJourneyQueryCompute;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaUserJourneyQueryDataSource;
  /**
   * Whether to exclude anonymous traffic.
   */
  "excludeAnonymousTraffic"?: boolean;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<UserJourneyGroupBy>;
  /**
   * the variable name that will be used in a formula
   */
  "name": string;
  /**
   * Formula User Journey Query Search.
   */
  "search": FormulaUserJourneyQuerySearch;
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
      type: "FormulaUserJourneyQueryCompute",
      required: true,
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaUserJourneyQueryDataSource",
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
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    search: {
      baseName: "search",
      type: "FormulaUserJourneyQuerySearch",
      required: true,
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
    return FormulaUserJourneyQuery.attributeTypeMap;
  }

  public constructor() {}
}
