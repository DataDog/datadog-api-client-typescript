/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FlatSortBy } from "./FlatSortBy";
import { HeatgridSortAndOrderByNestingDisplay } from "./HeatgridSortAndOrderByNestingDisplay";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Heatgrid Sort And Order By.
 */
export class HeatgridSortAndOrderBy {
  /**
   * Heatgrid Sort And Order By Nesting Display.
   */
  "nestingDisplay": HeatgridSortAndOrderByNestingDisplay;
  /**
   * Sort spec for the "flat" heatgrid nesting display.
   *
   * Flat mode means every series — regardless of which query or group-by
   * produced it — is treated as a separate row. Sort is therefore defined by
   * a single property:
   *   - `value`: reduce each series' timeseries values to a scalar using
   *     `aggregation`, then sort by that scalar.
   *   - `label`: sort alphabetically by the series' display label.
   */
  "sortBy": FlatSortBy;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    nestingDisplay: {
      baseName: "nesting_display",
      type: "HeatgridSortAndOrderByNestingDisplay",
      required: true,
    },
    sortBy: {
      baseName: "sort_by",
      type: "FlatSortBy",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HeatgridSortAndOrderBy.attributeTypeMap;
  }

  public constructor() {}
}
