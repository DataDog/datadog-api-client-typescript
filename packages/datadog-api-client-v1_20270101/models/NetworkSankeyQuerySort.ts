/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { NetworkSankeyQuerySortOrder } from "./NetworkSankeyQuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Sorting configuration for the results.
 */
export class NetworkSankeyQuerySort {
  /**
   * Field.
   */
  "field": string;
  /**
   * Network Sankey Query Sort Order.
   */
  "order": NetworkSankeyQuerySortOrder;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    field: {
      baseName: "field",
      type: "string",
      required: true,
    },
    order: {
      baseName: "order",
      type: "NetworkSankeyQuerySortOrder",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return NetworkSankeyQuerySort.attributeTypeMap;
  }

  public constructor() {}
}
