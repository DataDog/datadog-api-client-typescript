/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AudienceFilters } from "./AudienceFilters";
import { OccurrenceFilter } from "./OccurrenceFilter";
import { RumSourceSankeyQueryDataSource } from "./RumSourceSankeyQueryDataSource";
import { RumSourceSankeyQueryJoinKeys } from "./RumSourceSankeyQueryJoinKeys";
import { RumSourceSankeyQueryMode } from "./RumSourceSankeyQueryMode";
import { RumSourceSankeyQuerySampling } from "./RumSourceSankeyQuerySampling";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * When only the source is set, we can customize the number of steps of the sankey.
 */
export class RumSourceSankeyQuery {
  /**
   * Audience Filters.
   */
  "audienceFilters"?: AudienceFilters;
  /**
   * Data source for the query.
   */
  "dataSource": RumSourceSankeyQueryDataSource;
  /**
   * Entries per step.
   */
  "entriesPerStep"?: number;
  /**
   * Event filter.
   */
  "eventFilter"?: string;
  /**
   * Rum Source Sankey Query Join Keys.
   */
  "joinKeys"?: RumSourceSankeyQueryJoinKeys;
  /**
   * Display or operating mode.
   */
  "mode": RumSourceSankeyQueryMode;
  /**
   * Maximum number of steps after the source. Default is 5 in the backend.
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
   * Rum Source Sankey Query Sampling.
   */
  "sampling"?: RumSourceSankeyQuerySampling;
  /**
   * Determines the start of the sankey
   */
  "source": string;
  /**
   * Subquery id.
   */
  "subqueryId"?: string;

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
      type: "RumSourceSankeyQueryDataSource",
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
      type: "RumSourceSankeyQueryJoinKeys",
    },
    mode: {
      baseName: "mode",
      type: "RumSourceSankeyQueryMode",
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
      type: "RumSourceSankeyQuerySampling",
    },
    source: {
      baseName: "source",
      type: "string",
      required: true,
    },
    subqueryId: {
      baseName: "subquery_id",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RumSourceSankeyQuery.attributeTypeMap;
  }

  public constructor() {}
}
