/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RecommendationsFilterRequestScope } from "./RecommendationsFilterRequestScope";
import { RecommendationsFilterRequestSortItems } from "./RecommendationsFilterRequestSortItems";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes used to filter and sort cost recommendations.
 */
export class RecommendationsFilterRequestDataAttributes {
  /**
   * Additional fields to return from the recommendation event's custom attributes, selected
   * by dotted paths such as `tags.env` or wildcard patterns such as `*target*`.
   * Arrays are traversed without indexes. Matched objects and arrays are returned whole.
   * A maximum of 256 selectors can be requested. Selectors that match nothing return no field.
   * Deprecated: use `projection`, which keeps the structure of the selected fields.
   * A request can't have both `extra_fields` and `projection`.
   */
  "extraFields"?: Array<string>;
  /**
   * Filter expression applied to the recommendations. When supplied, this attribute overrides
   * `data.id`, including when empty. When omitted, `data.id` is used. If the resulting filter
   * is empty, it defaults to `*`. Scope, view, and pagination still apply.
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
   * leave out both `from` and `to` to read the current recommendations.
   */
  "from"?: string;
  /**
   * Parts of each recommendation event to return in the `custom` and `tag` attributes. `@a.b` selects
   * the attribute `a.b`, returned in `custom.a.b`; a bare `a` selects the tag `a`, returned in `tag.a`.
   * A `*` matches any characters within one path segment or tag key, for example `@actions.*_state`.
   * Selected parts keep the event's structure and JSON types: arrays stay arrays, with only the
   * selected fields in each element, and a path that ends on an object returns the whole object.
   * The other attributes are still returned. A maximum of 256 paths can be requested. A request
   * can't have both `projection` and `extra_fields`.
   *
   * The default paths `@code_location.file_path`, `@actions.recommender.id`,
   * `@actions.ccm_work_item.id`, `@actions.ccm_work_item.key`, and `@actions.ccm_work_item.status`
   * are always added to the request's paths, so each result shows the file that defines the
   * resource, when known, and its actions' Cloud Cost Management work items. Add paths for more
   * fields, for example `@code_location.*`, `@actions.ccm_work_item.updated_at`, or
   * `@actions.ccm_work_item.*`. An action without a work item still returns its
   * `recommender.id`, so the actions stay aligned with the event's `actions`.
   */
  "projection"?: Array<string>;
  /**
   * Recommendations scope. Defaults to `ccm`; use `experiment` for experimental recommendations
   * or `*` for both. An empty value is treated as `ccm`.
   */
  "scope"?: RecommendationsFilterRequestScope;
  /**
   * Ordered list of sort clauses applied to the result set.
   */
  "sort"?: Array<RecommendationsFilterRequestSortItems>;
  /**
   * End of the time range to read, exclusive, in the same formats as `from`. Rounding moves `to`
   * forward to the end of the unit. Defaults to now. `from` must be before `to`. A range that holds
   * no whole millisecond or no generation returns no recommendations.
   */
  "to"?: string;
  /**
   * Status view to return: `all`, `active` (not dismissed), `dismissed`, `open`, `in-progress`,
   * or `completed`. Defaults to `all`, which returns recommendations in every status.
   * Unless the time range holds only the latest generation, rows match on their stored status.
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
    extraFields: {
      baseName: "extra_fields",
      type: "Array<string>",
    },
    filter: {
      baseName: "filter",
      type: "string",
    },
    from: {
      baseName: "from",
      type: "string",
    },
    projection: {
      baseName: "projection",
      type: "Array<string>",
    },
    scope: {
      baseName: "scope",
      type: "RecommendationsFilterRequestScope",
    },
    sort: {
      baseName: "sort",
      type: "Array<RecommendationsFilterRequestSortItems>",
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
    return RecommendationsFilterRequestDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
