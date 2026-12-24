/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BetweenModeQueryConversionType } from "./BetweenModeQueryConversionType";
import { BetweenModeQueryCountingMethod } from "./BetweenModeQueryCountingMethod";
import { BetweenModeQueryDataSource } from "./BetweenModeQueryDataSource";
import { BetweenModeQueryExpandedPrefixesItem } from "./BetweenModeQueryExpandedPrefixesItem";
import { BetweenModeQuerySampling } from "./BetweenModeQuerySampling";
import { BetweenModeQueryTarget } from "./BetweenModeQueryTarget";
import { JourneyMapGroupBy } from "./JourneyMapGroupBy";
import { UserJourneySearch } from "./UserJourneySearch";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Journey Map query visualizing paths between two funnel steps.
 */
export class BetweenModeQuery {
  /**
   * Between Mode Query Conversion Type.
   */
  "conversionType"?: BetweenModeQueryConversionType;
  /**
   * Between Mode Query Counting Method.
   */
  "countingMethod"?: BetweenModeQueryCountingMethod;
  /**
   * Data source for the query.
   */
  "dataSource": BetweenModeQueryDataSource;
  /**
   * Max nodes shown per step
   */
  "entriesPerStep"?: number;
  /**
   * Filters intermediate events by type
   */
  "eventFilter"?: string;
  /**
   * Expanded prefixes.
   */
  "expandedPrefixes"?: Array<BetweenModeQueryExpandedPrefixesItem>;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<JourneyMapGroupBy>;
  /**
   * Between Mode Query Sampling.
   */
  "sampling"?: BetweenModeQuerySampling;
  /**
   * User Journey Search.
   */
  "search": UserJourneySearch;
  /**
   * Between Mode Query Target.
   */
  "target": BetweenModeQueryTarget;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    conversionType: {
      baseName: "conversion_type",
      type: "BetweenModeQueryConversionType",
    },
    countingMethod: {
      baseName: "counting_method",
      type: "BetweenModeQueryCountingMethod",
    },
    dataSource: {
      baseName: "data_source",
      type: "BetweenModeQueryDataSource",
      required: true,
    },
    entriesPerStep: {
      baseName: "entries_per_step",
      type: "number",
      format: "double",
    },
    eventFilter: {
      baseName: "event_filter",
      type: "string",
    },
    expandedPrefixes: {
      baseName: "expanded_prefixes",
      type: "Array<BetweenModeQueryExpandedPrefixesItem>",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<JourneyMapGroupBy>",
    },
    sampling: {
      baseName: "sampling",
      type: "BetweenModeQuerySampling",
    },
    search: {
      baseName: "search",
      type: "UserJourneySearch",
      required: true,
    },
    target: {
      baseName: "target",
      type: "BetweenModeQueryTarget",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return BetweenModeQuery.attributeTypeMap;
  }

  public constructor() {}
}
