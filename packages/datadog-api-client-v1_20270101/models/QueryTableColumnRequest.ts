/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CellDisplayModeOption } from "./CellDisplayModeOption";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query Table Column Request.
 */
export class QueryTableColumnRequest {
  /**
   * Optional human-readable display alias.
   */
  "alias"?: string;
  /**
   * Cell Display Mode Option.
   */
  "cellDisplayMode"?: CellDisplayModeOption;
  /**
   * Name.
   */
  "name": string;
  /**
   * Query Sort Order.
   */
  "order"?: QuerySortOrder;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    alias: {
      baseName: "alias",
      type: "string",
    },
    cellDisplayMode: {
      baseName: "cell_display_mode",
      type: "CellDisplayModeOption",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    order: {
      baseName: "order",
      type: "QuerySortOrder",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return QueryTableColumnRequest.attributeTypeMap;
  }

  public constructor() {}
}
