/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ChangeTypeOptions } from "./ChangeTypeOptions";
import { CompareToOptions } from "./CompareToOptions";
import { OrderByOptions } from "./OrderByOptions";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Change Backend Request Q.
 */
export class ChangeBackendRequestQ {
  /**
   * Change Type Options.
   */
  "changeType"?: ChangeTypeOptions;
  /**
   * Compare To Options.
   */
  "compareTo"?: CompareToOptions;
  /**
   * Increase good.
   */
  "increaseGood"?: boolean;
  /**
   * Limits the number of rows shown in the Change widget's table UI.
   * This is applied after all the change calculations done in the widget code
   * unlike any query or request-level limits.
   */
  "limit"?: number;
  /**
   * Order By Options.
   */
  "orderBy"?: OrderByOptions;
  /**
   * Query Sort Order.
   */
  "orderDir"?: QuerySortOrder;
  /**
   * Query definition. Deprecated - Use `queries` and `formulas` instead.
   */
  "q": string;
  /**
   * Show present.
   */
  "showPresent"?: boolean;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    changeType: {
      baseName: "change_type",
      type: "ChangeTypeOptions",
    },
    compareTo: {
      baseName: "compare_to",
      type: "CompareToOptions",
    },
    increaseGood: {
      baseName: "increase_good",
      type: "boolean",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    orderBy: {
      baseName: "order_by",
      type: "OrderByOptions",
    },
    orderDir: {
      baseName: "order_dir",
      type: "QuerySortOrder",
    },
    q: {
      baseName: "q",
      type: "string",
      required: true,
    },
    showPresent: {
      baseName: "show_present",
      type: "boolean",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ChangeBackendRequestQ.attributeTypeMap;
  }

  public constructor() {}
}
