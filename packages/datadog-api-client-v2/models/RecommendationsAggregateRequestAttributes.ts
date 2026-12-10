/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RecommendationsAggregateCompute } from "./RecommendationsAggregateCompute";
import { RecommendationsAggregateGroupBy } from "./RecommendationsAggregateGroupBy";
import { RecommendationsFilterRequestScope } from "./RecommendationsFilterRequestScope";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The recommendations to aggregate, and what to compute over them.
 */
export class RecommendationsAggregateRequestAttributes {
  /**
   * Values to compute for each bucket. At least one is required, and at most 10 are supported.
   */
  "computes": Array<RecommendationsAggregateCompute>;
  /**
   * Filter expression selecting the recommendations, as in `SearchCostRecommendations`.
   */
  "filter"?: string;
  /**
   * Start of the time range to read, inclusive. Accepts an ISO 8601 date and time (for example,
   * `2026-11-30T12:00:00Z`; a time without an offset is UTC), a date (`2026-11-30`, read as 00:00 UTC),
   * a Unix timestamp, or date math. A number is a Unix timestamp in seconds when that is at most
   * 10 years after the current time, and in milliseconds otherwise. Date math starts from `now`, or
   * from a timestamp followed by `||` (for example, `2026-11-30||+12h`), and applies any number of
   * `+` or `-` steps (for example, `now-7d`) and `/` rounding steps (for example, `now/d`), with the
   * units `y`, `M`, `w`, `d`, `h` or `H` (hours), `m`, `s`, and `ms`. A step number is at most
   * 2147483647, and smaller limits apply to some units. Rounding moves `from` back to the start of
   * the unit. Times are resolved to the millisecond: a fractional time rounds up to the next
   * millisecond, and `meta.window` shows the rounded range read. Times before 1970 or after 9999
   * are rejected. Defaults to 1 day before `to`. A 1-day range holds exactly one generation, so
   * leave out both `from` and `to` to aggregate the current recommendations.
   */
  "from"?: string;
  /**
   * Fields to group by, outermost first. Each bucket has one value per field. Without `group_by`, the
   * response has one bucket, or one per currency with a monetary compute, and none when no
   * recommendations match.
   */
  "groupBy"?: Array<RecommendationsAggregateGroupBy>;
  /**
   * Recommendations scope. Defaults to `ccm`; use `experiment` for experimental recommendations
   * or `*` for both. An empty value is treated as `ccm`.
   */
  "scope"?: RecommendationsFilterRequestScope;
  /**
   * End of the time range to read, exclusive, in the same formats as `from`. Rounding moves `to`
   * forward to the end of the unit. Defaults to now. `from` must be before `to`. A range that holds
   * no whole millisecond or no generation returns no buckets, with every compute in `missing_computes`.
   */
  "to"?: string;
  /**
   * Status view to aggregate: `all`, `active` (not dismissed), `dismissed`, `open`, `in-progress`, or
   * `completed`. Defaults to `all`.
   */
  "view"?: string;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    computes: {
      baseName: "computes",
      type: "Array<RecommendationsAggregateCompute>",
      required: true,
    },
    filter: {
      baseName: "filter",
      type: "string",
    },
    from: {
      baseName: "from",
      type: "string",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<RecommendationsAggregateGroupBy>",
    },
    scope: {
      baseName: "scope",
      type: "RecommendationsFilterRequestScope",
    },
    to: {
      baseName: "to",
      type: "string",
    },
    view: {
      baseName: "view",
      type: "string",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RecommendationsAggregateRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
