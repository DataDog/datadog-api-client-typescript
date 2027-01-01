/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CohortWindowSize } from "./CohortWindowSize";
import { DisplayMode } from "./DisplayMode";
import { ProductAnalyticsCohortQueryDataSource } from "./ProductAnalyticsCohortQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Product Analytics Cohort Query.
 */
export class ProductAnalyticsCohortQuery {
  /**
   * Data source for the query.
   */
  "dataSource": ProductAnalyticsCohortQueryDataSource;
  /**
   * Determine which numeric value to display
   * Absolute: the raw count of sessions as an integer
   * Percentage: The fraction of sessions relative to the first window in a cohort
   */
  "displayMode": DisplayMode;
  /**
   * Inclusion search.
   */
  "inclusionSearch": string;
  /**
   * Return search.
   */
  "returnSearch": string;
  /**
   * Segment id.
   */
  "segmentId"?: string;
  /**
   * Alignment behavior by window type:
   * - month is calendar aligned (months are not uniformly sized due to leap years, February, etc)
   * - week is calendar aligned (starts on Monday), rather than using the same weekday as today
   * - days are calculated relative to midnight
   */
  "windowSize": CohortWindowSize;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    dataSource: {
      baseName: "data_source",
      type: "ProductAnalyticsCohortQueryDataSource",
      required: true,
    },
    displayMode: {
      baseName: "display_mode",
      type: "DisplayMode",
      required: true,
    },
    inclusionSearch: {
      baseName: "inclusion_search",
      type: "string",
      required: true,
    },
    returnSearch: {
      baseName: "return_search",
      type: "string",
      required: true,
    },
    segmentId: {
      baseName: "segment_id",
      type: "string",
    },
    windowSize: {
      baseName: "window_size",
      type: "CohortWindowSize",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ProductAnalyticsCohortQuery.attributeTypeMap;
  }

  public constructor() {}
}
