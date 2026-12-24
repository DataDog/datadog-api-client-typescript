/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AudienceFilters } from "./AudienceFilters";
import { OccurrenceFilter } from "./OccurrenceFilter";
import { RumTargetSankeyQueryDataSource } from "./RumTargetSankeyQueryDataSource";
import { RumTargetSankeyQueryJoinKeys } from "./RumTargetSankeyQueryJoinKeys";
import { RumTargetSankeyQueryMode } from "./RumTargetSankeyQueryMode";
import { RumTargetSankeyQuerySampling } from "./RumTargetSankeyQuerySampling";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * When only the target is set, we can customize the number of steps of the sankey.
 */
export class RumTargetSankeyQuery {
  /**
   * Audience Filters.
   */
  "audienceFilters"?: AudienceFilters;
  /**
   * Data source for the query.
   */
  "dataSource": RumTargetSankeyQueryDataSource;
  /**
   * Entries per step.
   */
  "entriesPerStep"?: number;
  /**
   * Event filter.
   */
  "eventFilter"?: string;
  /**
   * Rum Target Sankey Query Join Keys.
   */
  "joinKeys"?: RumTargetSankeyQueryJoinKeys;
  /**
   * Display or operating mode.
   */
  "mode": RumTargetSankeyQueryMode;
  /**
   * Maximum number of steps before the target. Default is 5 in the backend.
   */
  "numberOfSteps"?: number;
  /**
   * Occurrence Filter.
   */
  "occurrences"?: OccurrenceFilter;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * Rum Target Sankey Query Sampling.
   */
  "sampling"?: RumTargetSankeyQuerySampling;
  /**
   * Subquery id.
   */
  "subqueryId"?: string;
  /**
   * Determines the end of the sankey
   */
  "target": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    audienceFilters: {
      baseName: "audience_filters",
      type: "AudienceFilters",
    },
    dataSource: {
      baseName: "data_source",
      type: "RumTargetSankeyQueryDataSource",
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
    joinKeys: {
      baseName: "join_keys",
      type: "RumTargetSankeyQueryJoinKeys",
    },
    mode: {
      baseName: "mode",
      type: "RumTargetSankeyQueryMode",
      required: true,
    },
    numberOfSteps: {
      baseName: "number_of_steps",
      type: "number",
      format: "double",
    },
    occurrences: {
      baseName: "occurrences",
      type: "OccurrenceFilter",
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    sampling: {
      baseName: "sampling",
      type: "RumTargetSankeyQuerySampling",
    },
    subqueryId: {
      baseName: "subquery_id",
      type: "string",
    },
    target: {
      baseName: "target",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RumTargetSankeyQuery.attributeTypeMap;
  }

  public constructor() {}
}
