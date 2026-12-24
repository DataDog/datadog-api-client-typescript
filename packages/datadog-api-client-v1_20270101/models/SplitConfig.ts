/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CalendarShiftSplitConfig } from "./CalendarShiftSplitConfig";
import { SplitConfigSort } from "./SplitConfigSort";
import { SplitDimension } from "./SplitDimension";
import { SplitVectorTagFilter } from "./SplitVectorTagFilter";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Split Config.
 */
export class SplitConfig {
  /**
   * Calendar Shift Split Config.
   */
  "calendarShift"?: CalendarShiftSplitConfig;
  /**
   * Limit.
   */
  "limit": number;
  /**
   * Sorting configuration for the results.
   */
  "sort": SplitConfigSort;
  /**
   * Split dimensions.
   */
  "splitDimensions": Array<SplitDimension>;
  /**
   * Split Vector.
   */
  "staticSplits"?: Array<Array<SplitVectorTagFilter>>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    calendarShift: {
      baseName: "calendar_shift",
      type: "CalendarShiftSplitConfig",
    },
    limit: {
      baseName: "limit",
      type: "number",
      required: true,
      format: "double",
    },
    sort: {
      baseName: "sort",
      type: "SplitConfigSort",
      required: true,
    },
    splitDimensions: {
      baseName: "split_dimensions",
      type: "Array<SplitDimension>",
      required: true,
    },
    staticSplits: {
      baseName: "static_splits",
      type: "Array<Array<SplitVectorTagFilter>>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SplitConfig.attributeTypeMap;
  }

  public constructor() {}
}
