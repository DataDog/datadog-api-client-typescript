/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CostRecommendationWindow } from "./CostRecommendationWindow";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Metadata about the aggregation.
 */
export class RecommendationsAggregateResponseMeta {
  /**
   * True when some buckets were dropped while aggregating, so values and the choice of top buckets
   * may be approximate.
   */
  "approximate": boolean;
  /**
   * Outputs of computes that have no value in any bucket.
   */
  "missingComputes": Array<string>;
  /**
   * Number of recommendations matching the filter whose status changed in the last few minutes, for
   * example through a dismissal or a work item update. The buckets use the recorded status, which can
   * lag by up to about 3 minutes, so up to this many recommendations may be counted under their
   * previous status. `0` means the buckets agree with the live status. Always `0` when the time range
   * doesn't include the latest generation. When `filter` mentions status, dismissal, or work item
   * attributes (text containing `status`, `dismiss`, or `work_item`, such as `@status` or
   * `@is_dismissed`), the filter isn't applied to this count, which then covers every recently changed recommendation in the latest
   * generation of the time range, so it is an upper bound.
   */
  "recentlyChanged": Int64;
  /**
   * The status view applied to the recommendations.
   */
  "view": string;
  /**
   * The time range read: the request's `from` and `to` resolved to the millisecond (a fractional
   * time rounds up), or their defaults. The range includes the events with `from` <= timestamp < `to`.
   */
  "window": CostRecommendationWindow;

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
    approximate: {
      baseName: "approximate",
      type: "boolean",
      required: true,
    },
    missingComputes: {
      baseName: "missing_computes",
      type: "Array<string>",
      required: true,
    },
    recentlyChanged: {
      baseName: "recently_changed",
      type: "number",
      required: true,
      format: "int64",
    },
    view: {
      baseName: "view",
      type: "string",
      required: true,
    },
    window: {
      baseName: "window",
      type: "CostRecommendationWindow",
      required: true,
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
    return RecommendationsAggregateResponseMeta.attributeTypeMap;
  }

  public constructor() {}
}
