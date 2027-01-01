/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaOrderByGroupType } from "./FormulaOrderByGroupType";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Order By Group.
 */
export class FormulaOrderByGroup {
  /**
   * Name.
   */
  "name": string;
  /**
   * Query Sort Order.
   */
  "order": QuerySortOrder;
  /**
   * Type discriminator.
   */
  "type": FormulaOrderByGroupType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    order: {
      baseName: "order",
      type: "QuerySortOrder",
      required: true,
    },
    type: {
      baseName: "type",
      type: "FormulaOrderByGroupType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaOrderByGroup.attributeTypeMap;
  }

  public constructor() {}
}
