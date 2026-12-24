/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { QuerySortOrder } from "./QuerySortOrder";
import { SplitSortCompute } from "./SplitSortCompute";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Sorting configuration for the results.
 */
export class SplitConfigSort {
  /**
   * Split Sort Compute.
   */
  "compute"?: SplitSortCompute;
  /**
   * Query Sort Order.
   */
  "order": QuerySortOrder;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    compute: {
      baseName: "compute",
      type: "SplitSortCompute",
    },
    order: {
      baseName: "order",
      type: "QuerySortOrder",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SplitConfigSort.attributeTypeMap;
  }

  public constructor() {}
}
