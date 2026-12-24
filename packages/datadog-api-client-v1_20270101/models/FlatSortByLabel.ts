/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FlatSortByLabelProperty } from "./FlatSortByLabelProperty";
import { QuerySortOrder } from "./QuerySortOrder";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Flat Sort By Label.
 */
export class FlatSortByLabel {
  /**
   * Query Sort Order.
   */
  "order": QuerySortOrder;
  /**
   * Flat Sort By Label Property.
   */
  "property": FlatSortByLabelProperty;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    order: {
      baseName: "order",
      type: "QuerySortOrder",
      required: true,
    },
    property: {
      baseName: "property",
      type: "FlatSortByLabelProperty",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FlatSortByLabel.attributeTypeMap;
  }

  public constructor() {}
}
