/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionEventQueryGroupBySort } from "./FormulaAndFunctionEventQueryGroupBySort";
import { GraphTarget } from "./GraphTarget";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Group-by configuration for user journey and funnel queries.
 * Extends EventsGroupBy with optional source and target fields.
 */
export class UserJourneyGroupBy {
  /**
   * Facet or attribute name.
   */
  "facet": string;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * whether to exclude an "N/A" group aggregating all events which are missing the grouping facet
   */
  "shouldExcludeMissing"?: boolean;
  /**
   * Formula And Function Event Query Group By Sort.
   */
  "sort"?: FormulaAndFunctionEventQueryGroupBySort;
  /**
   * Source.
   */
  "source"?: string;
  /**
   * Targets either a specific step or a path between steps in a funnel analysis for FormulaGraphQuery `compute` or `group_by`.
   *
   * Use this for flexible queries that focus on either individual steps or transitions between them in the graph.
   */
  "target"?: GraphTarget;
  /**
   * Value filters.
   */
  "valueFilters"?: Array<string>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    facet: {
      baseName: "facet",
      type: "string",
      required: true,
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    shouldExcludeMissing: {
      baseName: "should_exclude_missing",
      type: "boolean",
    },
    sort: {
      baseName: "sort",
      type: "FormulaAndFunctionEventQueryGroupBySort",
    },
    source: {
      baseName: "source",
      type: "string",
    },
    target: {
      baseName: "target",
      type: "GraphTarget",
    },
    valueFilters: {
      baseName: "value_filters",
      type: "Array<string>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return UserJourneyGroupBy.attributeTypeMap;
  }

  public constructor() {}
}
